import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const intervals = (n: number) =>
  Array.from({ length: n }, (_, i) => [i, i + 1]).reverse();
const spec: PerformanceSpec<A, R> = {
  id: 56,
  expectedTime: "O(n log n)",
  expectedSpace: "O(n) output",
  rationale: "Unsorted intervals require sorting, followed by one merge scan.",
  cases: [
    {
      name: "sorts and merges maximum interval count",
      size: "n = 10,000",
      timeoutMs: 750,
      iterations: 2,
      createInput: () => [intervals(10_000)],
      validate: (r) =>
        r.length === 1 && r[0]?.[0] === 0 && r[0]?.[1] === 10_000,
      benchmark: {
        baselineSize: "n = 1,000",
        createBaselineInput: () => [intervals(1_000)],
        maxGrowthRatio: 35,
      },
    },
  ],
};
export default spec;
