import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const balanced = (pairs: number) => "(".repeat(pairs) + ")".repeat(pairs);
const spec: PerformanceSpec<A, R> = {
  id: 20,
  expectedTime: "O(n)",
  expectedSpace: "O(n)",
  rationale: "A stack scan should process each bracket once.",
  cases: [
    {
      name: "scans maximum-length nesting",
      size: "n = 10,000",
      timeoutMs: 500,
      iterations: 10,
      createInput: () => [balanced(5_000)],
      validate: (r) => r === true,
      benchmark: {
        baselineSize: "n = 1,000",
        createBaselineInput: () => [balanced(500)],
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
