import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import { listFrom, listValues } from "../../../structures/List.ts";
import type { A, R } from "./solution.ts";
const input = (n: number): A => [listFrom(Array(n).fill(9)), listFrom([1])];
const spec: PerformanceSpec<A, R> = {
  id: 2,
  expectedTime: "O(max(m,n))",
  expectedSpace: "O(max(m,n)) output",
  rationale:
    "Each input node should be consumed once, including a carry through every digit.",
  cases: [
    {
      name: "propagates carry through maximum list length",
      size: "100 nodes",
      timeoutMs: 500,
      iterations: 100,
      createInput: () => input(100),
      validate: (r) => {
        const v = listValues(r);
        return (
          v.length === 101 &&
          v.slice(0, -1).every((x) => x === 0) &&
          v.at(-1) === 1
        );
      },
      benchmark: {
        baselineSize: "10 nodes",
        createBaselineInput: () => input(10),
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
