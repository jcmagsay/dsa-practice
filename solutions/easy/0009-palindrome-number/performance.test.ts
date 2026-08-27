import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const spec: PerformanceSpec<A, R> = {
  id: 9,
  expectedTime: "O(log |x|)",
  expectedSpace: "O(1)",
  rationale: "Only the decimal digits need inspection.",
  cases: [
    {
      name: "scales with digit count",
      size: "10 digits",
      timeoutMs: 500,
      iterations: 1_000,
      createInput: () => [2_147_447_412],
      validate: (r) => r === true,
      benchmark: {
        baselineSize: "3 digits",
        createBaselineInput: () => [121],
        maxGrowthRatio: 6,
      },
    },
  ],
};
export default spec;
