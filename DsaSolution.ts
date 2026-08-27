import { isDeepStrictEqual } from "node:util";
export type Difficulty = "easy" | "medium" | "hard";
export type TestSuite = "obvious" | "edge-cases";
export class NotImplementedError extends Error {
  constructor() {
    super("TODO: implement this solution");
  }
}
export interface TestCase<A extends unknown[], R> {
  name: string;
  input: A;
  expected: R;
  expectedInput?: A;
}
export interface DsaSolution<A extends unknown[] = unknown[], R = unknown> {
  id: number;
  slug: string;
  title: string;
  difficulty: Difficulty;
  url: string;
  solve: (...args: A) => R;
  tests: { obvious: TestCase<A, R>[]; edgeCases: TestCase<A, R>[] };
  normalize?: (value: R) => unknown;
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
      for (const suite of suites) {
        const cases = suite === "obvious" ? s.tests.obvious : s.tests.edgeCases;
        if (!cases.length) {
          console.log(`  ○ ${suite}: test cases not reviewed yet`);
          pending++;
          continue;
        }
        for (const c of cases)
          try {
            const input = structuredClone(c.input);
            const result = s.solve(...input);
            const actual = c.expectedInput ? input : result;
            const expected = c.expectedInput ?? c.expected;
            const normalize = s.normalize ?? ((v: unknown) => v);
            if (!isDeepStrictEqual(normalize(actual as never), normalize(expected as never))) {
              failures++;
              console.error(
                `  ✗ ${suite}: ${c.name}\n    expected ${JSON.stringify(expected)}\n    received ${JSON.stringify(actual)}`,
              );
            } else console.log(`  ✓ ${suite}: ${c.name}`);
          } catch (error) {
            if (error instanceof NotImplementedError) {
              console.log(`  ○ ${suite}: not implemented`);
              pending++;
              break;
            }
            failures++;
            console.error(`  ✗ ${suite}: ${c.name} threw`, error);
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
