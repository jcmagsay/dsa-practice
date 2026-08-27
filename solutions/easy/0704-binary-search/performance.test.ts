import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const values = (n: number) => Array.from({ length: n }, (_, i) => i * 2);
const spec: PerformanceSpec<A, R> = {
  id: 704,
  expectedTime: "O(log n)",
  expectedSpace: "O(1)",
  rationale:
    "Each comparison should discard half of the remaining sorted range.",
  cases: [
    {
      name: "search growth remains logarithmic",
      size: "n = 10,000",
      timeoutMs: 500,
      iterations: 1_000,
      createInput: () => [values(10_000), 19_998],
      validate: (r) => r === 9_999,
      benchmark: {
        baselineSize: "n = 100",
        createBaselineInput: () => [values(100), 198],
        maxGrowthRatio: 6,
      },
    },
  ],
};
export default spec;
