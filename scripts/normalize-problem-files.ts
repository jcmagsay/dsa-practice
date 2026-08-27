import { basename, dirname, join } from "node:path";
import { catalog } from "../solutions/catalog.ts";

const sourceRoot = Bun.argv[2];
if (!sourceRoot)
  throw new Error(
    "Usage: bun run normalize:problems /path/to/leetcode-javascript",
  );

for (const item of catalog) {
  const path = item.file;
  let contents = await Bun.file(path).text();
  const upstreamPath = join(
    sourceRoot,
    "solutions",
    `${basename(dirname(path))}.js`,
  );
  const upstream = await Bun.file(upstreamPath).text();
  const prompt = upstream.match(/^\/\*\*[\s\S]*?\*\//)?.[0];
  if (prompt && !contents.startsWith("/**"))
    contents = `${prompt}\n\n${contents}`;

  // Migrate the original two-implementation exercise model to one solution
  // exercised by two distinct test suites.
  if (contents.includes("export const bruteForce")) {
    contents = contents
      .replace("export const bruteForce", "export const solve")
      .replace(/\nexport const optimized =[\s\S]*?\n};/, "")
      .replace(/\n  bruteForce,\n  optimized,/, "\n  solve,")
      .replace(/\bbrute:/g, "obvious:")
      .replace(/\boptimized:/g, "edgeCases:")
      .replace(
        "Replace either or both function bodies.",
        "Replace this function body.",
      );
  }
  if (!contents.includes("// ---------- Types ----------")) {
    contents = contents.replace(
      /(type A=|type Args =)/,
      "// ---------- Types ----------\n$1",
    );
  }
  if (!contents.includes("// ========== START: YOUR SOLUTION ==========")) {
    contents = contents.replace(
      /\/\/ ---------- Your code ----------\n|(?=export const solve)/,
      "// ========== START: YOUR SOLUTION ==========\n// Replace either or both function bodies. Do not edit below the END marker.\n",
    );
  }
  if (!contents.includes("// ========== END: YOUR SOLUTION ==========")) {
    contents = contents.replace(
      /\/\/ ---------- Test configuration ----------/,
      "// ========== END: YOUR SOLUTION ==========\n\n// ---------- Test configuration ----------",
    );
  }
  if (!contents.includes("// ---------- Test configuration ----------")) {
    contents = contents.replace(
      /(const s:|const solution:)/,
      "// ---------- Test configuration ----------\n$1",
    );
  }
  await Bun.write(path, contents);
}
console.log(`Normalized ${catalog.length} problem files.`);
