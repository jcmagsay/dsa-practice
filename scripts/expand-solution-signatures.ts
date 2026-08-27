import { basename, dirname, join } from "node:path";
import ts from "typescript";
import { catalog } from "../solutions/catalog.ts";

const sourceRoot = Bun.argv[2];
if (!sourceRoot)
  throw new Error(
    "Usage: bun run signatures:expand /path/to/leetcode-javascript",
  );

const parameterNamesFromUpstream = async (file: string): Promise<string[]> => {
  const upstream = await Bun.file(
    join(sourceRoot, "solutions", `${basename(dirname(file))}.js`),
  ).text();
  const afterPrompt = upstream.replace(/^\/\*\*[\s\S]*?\*\//, "");
  const signatureDoc = afterPrompt.match(/\/\*\*[\s\S]*?\*\//)?.[0] ?? "";
  return [
    ...signatureDoc.matchAll(/@param\s+\{[^}]+\}\s+([A-Za-z_$][\w$]*)/g),
  ].map((match) => match[1]!);
};

for (const item of catalog) {
  let text = await Bun.file(item.file).text();
  const source = ts.createSourceFile(
    item.file,
    text,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const aliases = source.statements.filter(ts.isTypeAliasDeclaration);
  const argsAlias = aliases.find(
    (node) => node.name.text === "A" || node.name.text === "Args",
  );
  const resultAlias = aliases.find(
    (node) => node.name.text === "R" || node.name.text === "Result",
  );
  const statement = source.statements.find(
    (node) =>
      ts.isVariableStatement(node) &&
      node.declarationList.declarations.some(
        (declaration) =>
          ts.isIdentifier(declaration.name) &&
          declaration.name.text === "solve",
      ),
  );
  if (
    !argsAlias ||
    !resultAlias ||
    !statement ||
    !ts.isVariableStatement(statement)
  )
    throw new Error(`Unsupported solution shape: ${item.file}`);
  const declaration = statement.declarationList.declarations.find(
    (node) => ts.isIdentifier(node.name) && node.name.text === "solve",
  )!;
  if (!declaration.initializer || !ts.isArrowFunction(declaration.initializer))
    throw new Error(`solve is not an arrow function: ${item.file}`);

  const arrow = declaration.initializer;
  let names: string[];
  let types: string[];
  if (ts.isTupleTypeNode(argsAlias.type) && item.reviewedTests) {
    names =
      arrow.parameters.length === 1 &&
      ts.isArrayBindingPattern(arrow.parameters[0]!.name)
        ? arrow.parameters[0]!.name.elements.map((element) =>
            ts.isBindingElement(element) && ts.isIdentifier(element.name)
              ? element.name.text.replace(/^_/, "")
              : "input",
          )
        : arrow.parameters.map((parameter) =>
            ts.isIdentifier(parameter.name) ? parameter.name.text : "input",
          );
    types = argsAlias.type.elements.map((element) =>
      element.getText(source).replace(/^\w+\??:\s*/, ""),
    );
  } else {
    names = await parameterNamesFromUpstream(item.file);
    types = names.map(() => "unknown");
  }
  const seen = new Map<string, number>();
  names = names.map((name, index) => {
    const base = name || `input${index + 1}`;
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return count === 1 ? base : `${base}${count}`;
  });
  const params = names
    .map((name, index) => `${name}: ${types[index] ?? "unknown"}`)
    .join(", ");
  const returnType = resultAlias.type.getText(source);
  const declarationStart = statement.getStart(source);
  const bodyStart = arrow.body.getStart(source);
  const signature = `export const solve = (${params}): ${returnType} => `;
  const edits: Array<{ start: number; end: number; replacement: string }> = [
    { start: declarationStart, end: bodyStart, replacement: signature },
  ];
  if (!item.reviewedTests) {
    const tuple = `[${names.map((name) => `${name}: unknown`).join(", ")}]`;
    edits.push({
      start: argsAlias.type.getStart(source),
      end: argsAlias.type.end,
      replacement: tuple,
    });
  }
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    text = text.slice(0, edit.start) + edit.replacement + text.slice(edit.end);
  }
  await Bun.write(item.file, text);
}
console.log(`Expanded signatures for ${catalog.length} solutions.`);
