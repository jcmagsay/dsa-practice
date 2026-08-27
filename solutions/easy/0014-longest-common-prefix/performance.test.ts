import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const words = (count: number, length: number) =>
  Array.from(
    { length: count },
    (_, i) => "a".repeat(length - 1) + (i === count - 1 ? "b" : "a"),
  );
const spec: PerformanceSpec<A, R> = {
  id: 14,
  expectedTime: "O(total characters)",
  expectedSpace: "O(1) auxiliary",
  rationale:
    "At worst every relevant character across all strings is compared.",
  cases: [
    {
      name: "compares maximum-size shared prefixes",
      size: "200 × 200 characters",
      timeoutMs: 500,
      iterations: 20,
      createInput: () => [words(200, 200)],
      validate: (r) => r === "a".repeat(199),
      benchmark: {
        baselineSize: "20 × 20 characters",
        createBaselineInput: () => [words(20, 20)],
        maxGrowthRatio: 180,
      },
    },
  ],
};
export default spec;
