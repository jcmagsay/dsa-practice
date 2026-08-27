import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const descending = (n: number) => Array.from({ length: n }, (_, i) => n - i);
const spec: PerformanceSpec<A, R> = {
  id: 121,
  expectedTime: "O(n)",
  expectedSpace: "O(1)",
  rationale:
    "Tracking the minimum price and best gain requires one pass; descending data forces examination of every day.",
  cases: [
    {
      name: "scans maximum-length falling prices",
      size: "n = 100,000",
      timeoutMs: 500,
      iterations: 3,
      createInput: () => [descending(100_000)],
      validate: (r) => r === 0,
      benchmark: {
        baselineSize: "n = 10,000",
        createBaselineInput: () => [descending(10_000)],
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
