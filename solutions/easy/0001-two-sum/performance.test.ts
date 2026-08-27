import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";

const spec: PerformanceSpec<A, R> = {
  id: 1,
  expectedTime: "O(n)",
  expectedSpace: "O(n)",
  rationale:
    "A single pass can store previously seen complements. The pair is placed at the end so repeated full-array scans are exposed.",
  cases: [
    {
      name: "finds a pair at the maximum input length",
      size: "n = 10,000",
      timeoutMs: 2_000,
      iterations: 3,
      createInput: () => [
        Array.from({ length: 10_000 }, (_, index) => index),
        19_997,
      ],
      validate: (indices, [nums, target]) =>
        indices.length === 2 &&
        indices[0] !== indices[1] &&
        nums[indices[0]!]! + nums[indices[1]!]! === target,
      benchmark: {
        baselineSize: "n = 2,000",
        createBaselineInput: () => [
          Array.from({ length: 2_000 }, (_, index) => index),
          3_997,
        ],
        inputScaleRatio: 5,
        maxGrowthRatio: 12,
      },
    },
  ],
};

export default spec;
