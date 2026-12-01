import { inspect, isDeepStrictEqual } from "node:util";
export type Difficulty = "easy" | "medium" | "hard";
export type TestSuite = "obvious" | "edge-cases";
export class NotImplementedError extends Error {
  constructor() {
    super("TODO: implement this solution");
  }
}
export interface TestCase<A extends unknown[], R> {
  name: string;
  rationale?: string;
  input: A;
  expected: R;
  expectedAlternatives?: R[];
  expectedInput?: A;
}
export function expectedValues(c: TestCase<unknown[], unknown>): unknown[] {
  return c.expectedInput ? [c.expectedInput] : [c.expected, ...(c.expectedAlternatives ?? [])];
}
export interface DsaSolution<A extends unknown[] = unknown[], R = unknown> {
  id: number;
  slug: string;
  title: string;
  difficulty: Difficulty;
  url: string;
  solve: (...args: A) => R;
  tests: { obvious: TestCase<A, R>[]; edgeCases: TestCase<A, R>[] };
  argumentNames?: { [Index in keyof A]: string };
  normalize?: (value: R) => unknown;
}

const formatValue = (value: unknown) =>
  inspect(value, { depth: null, maxArrayLength: null, breakLength: 80 })
    .replaceAll("\n", "\n      ");

const formatFailure = (message: string) =>
  Bun.enableANSIColors ? `\x1b[31m${message}\x1b[0m` : message;

function describeCase(s: DsaSolution, c: TestCase<unknown[], unknown>) {
  const lines: string[] = [];
  if (c.rationale) lines.push(`    Checks: ${c.rationale}`);
  lines.push("    Input:");
  for (const [index, value] of c.input.entries()) {
    const name = s.argumentNames?.[index] ?? `Argument ${index + 1}`;
    lines.push(`      ${name} = ${formatValue(value)}`);
  }
  const label = c.expectedInput ? "Expected input after call" : "Expected";
  lines.push(`    ${label}: ${expectedValues(c).map(formatValue).join(" or ")}`);
  return lines.join("\n");
}

class Registry {
  private readonly solutions = new Map<number, DsaSolution>();
  register<A extends unknown[], R>(s: DsaSolution<A, R>) {
    if (this.solutions.has(s.id)) throw new Error(`Duplicate id ${s.id}`);
    this.solutions.set(s.id, s as unknown as DsaSolution);
  }
  list() {
    return [...this.solutions.values()].sort((a, b) => a.id - b.id);
  }
  find(q: string) {
    const n = q.toLowerCase();
    return this.list().find(
      (s) => String(s.id) === n || s.slug === n || s.title.toLowerCase() === n,
    );
  }
  run(options: { problem?: string; suite?: TestSuite | "all" } = {}) {
    const selected = options.problem
      ? ([this.find(options.problem)].filter(Boolean) as DsaSolution[])
      : this.list();
    if (!selected.length)
      throw new Error(`Unknown problem: ${options.problem}`);
    let failures = 0,
      pending = 0;
    for (const s of selected) {
      console.log(
        `\n${String(s.id).padStart(4, "0")} · ${s.title} [${s.difficulty}]`,
      );
      const suites: TestSuite[] =
        options.suite && options.suite !== "all"
          ? [options.suite]
          : ["obvious", "edge-cases"];
      let caseNumber = 0;
      for (const suite of suites) {
        const cases = suite === "obvious" ? s.tests.obvious : s.tests.edgeCases;
        console.log(`\n  ${suite === "obvious" ? "Core cases" : "Edge cases"}`);
        if (!cases.length) {
          console.log("  ○ Test cases not reviewed yet");
          pending++;
          continue;
        }
        for (const c of cases) {
          const heading = `Test case #${++caseNumber} — ${c.name}`;
          try {
            const input = structuredClone(c.input);
            const result = s.solve(...input);
            const actual = c.expectedInput ? input : result;
            const normalize = s.normalize ?? ((v: unknown) => v);
            const normalizedActual = normalize(actual);
            if (
              !expectedValues(c).some((expected) =>
                isDeepStrictEqual(normalizedActual, normalize(expected)),
              )
            ) {
              failures++;
              console.log(
                formatFailure(
                  `  ✗ ${heading}\n${describeCase(s, c)}\n    Received: ${formatValue(actual)}\n`,
                ),
              );
            } else console.log(`  ✓ ${heading}\n${describeCase(s, c)}\n`);
          } catch (error) {
            if (error instanceof NotImplementedError) {
              console.log("  ○ Solution is pending");
              pending++;
              caseNumber += cases.length - 1;
              break;
            }
            failures++;
            console.log(
              formatFailure(
                `  ✗ ${heading}\n${describeCase(s, c)}\n    Threw: ${formatValue(error)}\n`,
              ),
            );
          }
        }
      }
    }
    console.log(
      `\n${failures ? "FAILED" : "DONE"}: ${failures} failure(s), ${pending} pending suite(s)`,
    );
    return failures === 0;
  }
}
export default new Registry();
