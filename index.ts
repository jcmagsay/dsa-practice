import DsaSolutions, { type TestSuite } from "./DsaSolution.ts";
import { catalog } from "./solutions/catalog.ts";
const args = Bun.argv.slice(2);
const valueAfter = (flag: string) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : undefined;
};
if (args.includes("--list")) {
  const listed = args.includes("--practice")
    ? catalog.filter((s) => s.file.startsWith("solutions/"))
    : catalog;
  for (const s of listed)
    console.log(
      `${String(s.id).padStart(4, "0")}  ${s.difficulty.padEnd(6)}  ${s.reviewedTests ? "tested" : "scaffold"}  ${s.slug}`,
    );
  process.exit(0);
}
const suite = valueAfter("--suite") as TestSuite | "all" | undefined;
if (suite && !["obvious", "edge-cases", "all"].includes(suite))
  throw new Error("--suite must be obvious, edge-cases, or all");
const positional = args.find(
  (arg, i) => !arg.startsWith("--") && args[i - 1] !== "--suite",
);
const query = valueAfter("--problem") ?? positional;
const selected = query
  ? catalog.filter(
      (s) =>
        String(s.id) === query.toLowerCase() ||
        s.slug === query.toLowerCase() ||
        s.title.toLowerCase() === query.toLowerCase(),
    )
  : args.includes("--practice")
    ? catalog.filter((s) => s.file.startsWith("solutions/"))
    : catalog;
if (!selected.length) throw new Error(`Unknown problem: ${query}`);
await Promise.all(
  selected.map(
    (s) => import(`./${s.file.replace(/solution\.ts$/, "tests.test.ts")}`),
  ),
);
if (!DsaSolutions.run({ problem: query, suite })) process.exitCode = 1;
