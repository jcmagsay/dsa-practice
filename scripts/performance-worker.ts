import { NotImplementedError } from "../DsaSolution.ts";
import type { PerformanceSpec } from "../DsaPerformance.ts";

const [specPath, caseIndexText, variant = "primary"] = Bun.argv.slice(2);
if (!specPath || caseIndexText === undefined)
  throw new Error(
    "Usage: performance-worker <performance.test.ts> <case-index>",
  );

const spec = (await import(`../${specPath}`)).default as PerformanceSpec;
const performanceCase = spec.cases[Number(caseIndexText)];
if (!performanceCase)
  throw new Error(`Unknown performance case: ${caseIndexText}`);
const solutionPath = specPath.replace(/performance\.test\.ts$/, "solution.ts");
const { solve } = (await import(`../${solutionPath}`)) as {
  solve: (...args: unknown[]) => unknown;
};
const emit = (value: unknown) =>
  process.stdout.write(`__DSA_PERF__${JSON.stringify(value)}\n`);

// Candidate debug output can dominate short benchmarks and obscure algorithmic
// growth. Performance results are emitted directly through process.stdout.
console.log = () => {};
console.info = () => {};
console.debug = () => {};

try {
  const createInput =
    variant === "baseline"
      ? performanceCase.benchmark?.createBaselineInput
      : performanceCase.createInput;
  if (!createInput) throw new Error(`Case has no ${variant} input.`);
  const iterations = performanceCase.iterations ?? 1;
  let correct = true;
  let elapsedMs = 0;
  for (let iteration = 0; iteration < iterations; iteration++) {
    const input = createInput();
    const runnableInput = structuredClone(input);
    const started = performance.now();
    const result = solve(...runnableInput);
    elapsedMs += performance.now() - started;
    correct &&= performanceCase.validate(result, input);
  }
  emit({
    status: correct ? "passed" : "incorrect",
    elapsedMs: elapsedMs / iterations,
  });
} catch (error) {
  if (error instanceof NotImplementedError) emit({ status: "pending" });
  else
    emit({
      status: "error",
      message: error instanceof Error ? error.message : String(error),
    });
}
