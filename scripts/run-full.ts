const query = Bun.argv[2];
if (!query) throw new Error("Usage: bun full <id-or-slug>");

const run = async (command: string[]) => {
  const process = Bun.spawn(command, {
    stdin: "inherit",
    stdout: "inherit",
    stderr: "inherit",
  });
  return process.exited;
};

console.log("\nCORRECTNESS · obvious + edge/outlier suites");
const correctnessExit = await run([
  "bun",
  "run",
  "index.ts",
  "--suite",
  "all",
  "--problem",
  query,
]);

console.log("\nPERFORMANCE · deadline + growth benchmarks");
const performanceExit = await run([
  "bun",
  "run",
  "scripts/run-performance.ts",
  query,
]);

if (correctnessExit !== 0 || performanceExit !== 0) process.exitCode = 1;
