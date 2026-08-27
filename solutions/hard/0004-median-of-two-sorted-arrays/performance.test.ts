import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const arrays = (n: number): A => [
  Array.from({ length: n }, (_, i) => i * 2),
  Array.from({ length: n }, (_, i) => i * 2 + 1),
];
const spec: PerformanceSpec<A, R> = {
  id: 4,
  expectedTime: "O(log min(m,n))",
  expectedSpace: "O(1)",
  rationale:
    "Binary partitioning should grow logarithmically; the bounded domain makes repeated growth benchmarking more useful than a loose timeout alone.",
  cases: [
    {
      name: "partition growth remains logarithmic",
      size: "m = n = 1,000",
      timeoutMs: 750,
      iterations: 1_000,
      createInput: () => arrays(1_000),
      validate: (r) => r === 999.5,
      benchmark: {
        baselineSize: "m = n = 10",
        createBaselineInput: () => arrays(10),
        maxGrowthRatio: 7,
      },
    },
  ],
};
export default spec;
