import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const spec: PerformanceSpec<A, R> = {
  id: 5,
  expectedTime: "O(n²)",
  expectedSpace: "O(1) auxiliary",
  rationale:
    "Center expansion may inspect quadratically many matching character pairs but should avoid cubic substring enumeration.",
  cases: [
    {
      name: "expands through a maximum-length palindrome",
      size: "n = 1,000",
      timeoutMs: 750,
      iterations: 2,
      createInput: () => ["a".repeat(1_000)],
      validate: (r) => r === "a".repeat(1_000),
      benchmark: {
        baselineSize: "n = 250",
        createBaselineInput: () => ["a".repeat(250)],
        maxGrowthRatio: 30,
      },
    },
  ],
};
export default spec;
