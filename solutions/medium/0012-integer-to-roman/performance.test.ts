import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const spec: PerformanceSpec<A, R> = {
  id: 12,
  expectedTime: "O(1) for bounded input",
  expectedSpace: "O(1)",
  rationale:
    "The domain is capped at 3999, so timing is benchmarked repeatedly rather than treated as asymptotic proof.",
  cases: [
    {
      name: "converts the maximum value repeatedly",
      size: "num = 3,999",
      timeoutMs: 500,
      iterations: 5_000,
      createInput: () => [3_999],
      validate: (r, [num]) =>
        (num === 9 && r === "IX") || (num === 3_999 && r === "MMMCMXCIX"),
      benchmark: {
        baselineSize: "num = 9",
        createBaselineInput: () => [9],
        maxGrowthRatio: 8,
      },
    },
  ],
};
export default spec;
