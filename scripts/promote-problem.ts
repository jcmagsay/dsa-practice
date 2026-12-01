import { mkdir, rename } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import DsaSolutions from "../DsaSolution.ts";
import { catalog, type CatalogItem } from "../solutions/catalog.ts";

const query = Bun.argv[2]?.toLowerCase();
if (!query) throw new Error("Usage: bun promote <id-or-slug>");
const item = catalog.find(
  (problem) =>
    String(problem.id) === query ||
    problem.slug === query ||
    problem.title.toLowerCase() === query,
);
if (!item) throw new Error(`Unknown problem: ${query}`);
if (item.reviewedTests && item.file.startsWith("solutions/")) {
  console.log(`${item.id} ${item.title} is already promoted.`);
  process.exit(0);
}

await import(`../${item.file.replace(/solution\.ts$/, "tests.test.ts")}`);
const registered = DsaSolutions.find(String(item.id));
const minimumCasesPerSuite = 5;
if (
  !registered ||
  registered.tests.obvious.length < minimumCasesPerSuite ||
  registered.tests.edgeCases.length < minimumCasesPerSuite
) {
  throw new Error(
    `Promotion requires at least ${minimumCasesPerSuite} obvious cases and ${minimumCasesPerSuite} edge/outlier cases.`,
  );
}
const solutionSource = await Bun.file(item.file).text();
if (/\bunknown\b/.test(solutionSource)) {
  throw new Error(
    "Promotion requires verified input and result types; solution.ts still contains unknown.",
  );
}
const guide = await Bun.file(join(dirname(item.file), "README.md")).text();
if (guide.includes("Constraints have not been independently verified")) {
  throw new Error(
    "Promotion requires verified input constraints in README.md.",
  );
}
if (!guide.includes("## Examples and test coverage")) {
  throw new Error(
    "Promotion requires a generated categorized test-coverage summary.",
  );
}

const problemName = basename(dirname(item.file));
const destination = join("solutions", item.difficulty, problemName);
await mkdir(dirname(destination), { recursive: true });
await rename(dirname(item.file), destination);

const updated: CatalogItem[] = catalog.map((problem) =>
  problem.id === item.id
    ? {
        ...problem,
        file: join(destination, "solution.ts"),
        reviewedTests: true,
      }
    : problem,
);
const generated =
  `// Generated catalog. Do not edit by hand.\n` +
  `export interface CatalogItem { id: number; slug: string; title: string; difficulty: "easy" | "medium" | "hard"; file: string; reviewedTests: boolean; }\n` +
  `export const catalog: CatalogItem[] = ${JSON.stringify(updated, null, 2)};\n`;
await Bun.write("solutions/catalog.ts", generated);
console.log(`Promoted ${item.id} ${item.title} to ${destination}.`);
