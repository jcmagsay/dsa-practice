import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const chain = (n: number) =>
  Array.from({ length: n - 1 }, (_, i) => [i + 1, i]);
const spec: PerformanceSpec<A, R> = {
  id: 207,
  expectedTime: "O(V + E)",
  expectedSpace: "O(V + E)",
  rationale:
    "Topological traversal should process each course and prerequisite edge once.",
  cases: [
    {
      name: "traverses a maximum course chain",
      size: "V = 2,000, E = 1,999",
      timeoutMs: 750,
      iterations: 5,
      createInput: () => [2_000, chain(2_000)],
      validate: (r) => r === true,
      benchmark: {
        baselineSize: "V = 200, E = 199",
        createBaselineInput: () => [200, chain(200)],
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
