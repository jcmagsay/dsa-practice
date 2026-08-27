import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const grid = (n: number) =>
  Array.from({ length: n }, () => Array(n).fill("1") as string[]);
const spec: PerformanceSpec<A, R> = {
  id: 200,
  expectedTime: "O(rows × columns)",
  expectedSpace: "O(rows × columns) worst case",
  rationale:
    "Each grid cell should be visited at most a constant number of times.",
  cases: [
    {
      name: "flood-fills the maximum all-land grid",
      size: "300 × 300",
      timeoutMs: 750,
      iterations: 2,
      createInput: () => [grid(300)],
      validate: (r) => r === 1,
      benchmark: {
        baselineSize: "100 × 100",
        createBaselineInput: () => [grid(100)],
        maxGrowthRatio: 20,
      },
    },
  ],
};
export default spec;
