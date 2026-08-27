import type { PerformanceSpec } from "../../../DsaPerformance.ts";
import type { A, R } from "./solution.ts";
const text = (n: number) =>
  Array.from({ length: n }, (_, i) => String.fromCharCode(97 + (i % 26))).join(
    "",
  );
const spec: PerformanceSpec<A, R> = {
  id: 3,
  expectedTime: "O(n)",
  expectedSpace: "O(alphabet)",
  rationale:
    "A sliding window should advance each boundary monotonically despite frequent repeats.",
  cases: [
    {
      name: "handles maximum-length repeated alphabet",
      size: "n = 50,000",
      timeoutMs: 500,
      iterations: 3,
      createInput: () => [text(50_000)],
      validate: (r) => r === 26,
      benchmark: {
        baselineSize: "n = 5,000",
        createBaselineInput: () => [text(5_000)],
        maxGrowthRatio: 25,
      },
    },
  ],
};
export default spec;
