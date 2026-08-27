import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const text = (n: number) => "A".repeat(n);
const spec: PerformanceSpec<A, R> = {
  id: 6,
  expectedTime: "O(n)",
  expectedSpace: "O(n)",
  rationale: "Every character should be assigned to one row and emitted once.",
  cases: [
    {
      name: "converts maximum-length text",
      size: "n = 1,000",
      timeoutMs: 500,
      iterations: 100,
      createInput: () => [text(1_000), 499],
      validate: (r) => r === text(1_000),
      benchmark: {
        baselineSize: "n = 100",
        createBaselineInput: () => [text(100), 49],
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
