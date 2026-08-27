import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2231,
  slug: "largest-number-after-digit-swaps-by-parity",
  title: "Largest Number After Digit Swaps by Parity",
  difficulty: "easy",
  url: "https://leetcode.com/problems/largest-number-after-digit-swaps-by-parity/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
