import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const spec: PerformanceSpec<A, R> = {
  id: 13,
  expectedTime: "O(n)",
  expectedSpace: "O(1)",
  rationale: "Each Roman symbol should be consumed once.",
  cases: [
    {
      name: "parses a maximum-value numeral",
      size: "9 symbols",
      timeoutMs: 500,
      iterations: 2_000,
      createInput: () => ["MMMCMXCIX"],
      validate: (r) => r === 3999,
      benchmark: {
        baselineSize: "3 symbols",
        createBaselineInput: () => ["III"],
        maxGrowthRatio: 6,
      },
    },
  ],
};
export default spec;
