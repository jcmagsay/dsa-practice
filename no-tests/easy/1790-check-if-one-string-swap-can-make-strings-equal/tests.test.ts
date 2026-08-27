import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1790,
  slug: "check-if-one-string-swap-can-make-strings-equal",
  title: "Check if One String Swap Can Make Strings Equal",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
