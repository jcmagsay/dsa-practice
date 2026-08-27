import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const spec: PerformanceSpec<A, R> = {
  id: 7,
  expectedTime: "O(log |x|)",
  expectedSpace: "O(1)",
  rationale: "Work should be proportional to the decimal digit count.",
  cases: [
    {
      name: "scales with digit count",
      size: "10 digits",
      timeoutMs: 500,
      iterations: 1_000,
      createInput: () => [1_534_236_469],
      validate: (r) => r === 0,
      benchmark: {
        baselineSize: "3 digits",
        createBaselineInput: () => [123],
        maxGrowthRatio: 6,
      },
    },
  ],
};
export default spec;
