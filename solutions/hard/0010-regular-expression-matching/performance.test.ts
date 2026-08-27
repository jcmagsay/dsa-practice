import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const input = (n: number): A => [
  "a".repeat(n),
  "a*".repeat(Math.ceil(n * 0.75)),
];
const spec: PerformanceSpec<A, R> = {
  id: 10,
  expectedTime: "O(|s| × |p|)",
  expectedSpace: "O(|s| × |p|) or O(|p|)",
  rationale:
    "Memoization or dynamic programming should bound overlapping star branches by the string-pattern state space.",
  cases: [
    {
      name: "avoids exponential star backtracking",
      size: "|s| = 20, |p| = 60",
      timeoutMs: 750,
      iterations: 100,
      createInput: () => input(20),
      validate: (r) => r === true,
      benchmark: {
        baselineSize: "|s| = 5, |p| = 16",
        createBaselineInput: () => input(5),
        maxGrowthRatio: 35,
      },
    },
  ],
};
export default spec;
