import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const digits = (n: number) => "9".repeat(n);
const spec: PerformanceSpec<A, R> = {
  id: 8,
  expectedTime: "O(n)",
  expectedSpace: "O(1)",
  rationale:
    "Parsing should inspect the numeric prefix once and clamp without backtracking.",
  cases: [
    {
      name: "parses maximum-length overflowing prefix",
      size: "n = 200",
      timeoutMs: 500,
      iterations: 500,
      createInput: () => [digits(200)],
      validate: (r) => r === 2_147_483_647,
      benchmark: {
        baselineSize: "n = 20",
        createBaselineInput: () => [digits(20)],
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
