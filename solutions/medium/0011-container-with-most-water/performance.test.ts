import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const heights = (n: number) => Array(n).fill(10_000) as number[];
const spec: PerformanceSpec<A, R> = {
  id: 11,
  expectedTime: "O(n)",
  expectedSpace: "O(1)",
  rationale:
    "Two pointers should discard one boundary per step; checking every pair is quadratic.",
  cases: [
    {
      name: "handles maximum-length equal walls",
      size: "n = 100,000",
      timeoutMs: 500,
      iterations: 2,
      createInput: () => [heights(100_000)],
      validate: (r) => r === 999_990_000,
      benchmark: {
        baselineSize: "n = 10,000",
        createBaselineInput: () => [heights(10_000)],
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
