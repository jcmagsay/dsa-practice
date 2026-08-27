import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1505,
  slug: "minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits",
  title: "Minimum Possible Integer After at Most K Adjacent Swaps On Digits",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
