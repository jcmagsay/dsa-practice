import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const basin = (n: number) =>
  [100_000, ...Array(n - 2).fill(0), 100_000] as number[];
const spec: PerformanceSpec<A, R> = {
  id: 42,
  expectedTime: "O(n)",
  expectedSpace: "O(1) or O(n)",
  rationale:
    "Two pointers or prefix maxima should process each elevation a constant number of times.",
  cases: [
    {
      name: "fills a maximum-length wide basin",
      size: "n = 20,000",
      timeoutMs: 500,
      iterations: 5,
      createInput: () => [basin(20_000)],
      validate: (r) => r === 1_999_800_000,
      benchmark: {
        baselineSize: "n = 2,000",
        createBaselineInput: () => [basin(2_000)],
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
