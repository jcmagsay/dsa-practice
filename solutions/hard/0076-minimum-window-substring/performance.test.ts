import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const input = (n: number): A => ["a".repeat(n - 3) + "ABC", "ABC"];
const spec: PerformanceSpec<A, R> = {
  id: 76,
  expectedTime: "O(|s| + |t|)",
  expectedSpace: "O(alphabet)",
  rationale:
    "A sliding window should advance each boundary monotonically even when the only valid window is at the end.",
  cases: [
    {
      name: "finds a suffix window at maximum source length",
      size: "|s| = 100,000",
      timeoutMs: 500,
      iterations: 2,
      createInput: () => input(100_000),
      validate: (r) => r === "ABC",
      benchmark: {
        baselineSize: "|s| = 10,000",
        createBaselineInput: () => input(10_000),
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
