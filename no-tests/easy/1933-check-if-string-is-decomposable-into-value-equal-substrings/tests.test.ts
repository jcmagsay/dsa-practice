import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1933,
  slug: "check-if-string-is-decomposable-into-value-equal-substrings",
  title: "Check if String Is Decomposable Into Value-Equal Substrings",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
