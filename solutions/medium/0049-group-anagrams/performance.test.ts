import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const words = (count: number) =>
  Array.from({ length: count }, (_, i) =>
    i % 2 ? "b" + "a".repeat(99) : "a".repeat(99) + "b",
  );
const spec: PerformanceSpec<A, R> = {
  id: 49,
  expectedTime: "O(C log L) or better",
  expectedSpace: "O(C)",
  rationale:
    "Grouping may sort each length-L word; total characters C must not be compared pairwise across words.",
  cases: [
    {
      name: "groups the maximum total character volume",
      size: "C = 100,000",
      timeoutMs: 750,
      iterations: 2,
      createInput: () => [words(1_000)],
      validate: (r) => r.length === 1 && r[0]?.length === 1_000,
      benchmark: {
        baselineSize: "C = 10,000",
        createBaselineInput: () => [words(100)],
        maxGrowthRatio: 30,
      },
    },
  ],
};
export default spec;
