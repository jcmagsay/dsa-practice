import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const ones = (n: number) => Array(n).fill(1) as number[];
const spec: PerformanceSpec<A, R> = {
  id: 238,
  expectedTime: "O(n)",
  expectedSpace: "O(1) auxiliary excluding output",
  rationale:
    "Prefix and suffix products should require two linear passes, not one product scan per index.",
  cases: [
    {
      name: "processes maximum-length array",
      size: "n = 100,000",
      timeoutMs: 500,
      iterations: 2,
      createInput: () => [ones(100_000)],
      validate: (r) => r.length === 100_000 && r.every((x) => x === 1),
      benchmark: {
        baselineSize: "n = 10,000",
        createBaselineInput: () => [ones(10_000)],
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
