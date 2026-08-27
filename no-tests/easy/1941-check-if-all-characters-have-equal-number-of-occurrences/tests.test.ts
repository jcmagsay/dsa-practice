import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1941,
  slug: "check-if-all-characters-have-equal-number-of-occurrences",
  title: "Check if All Characters Have Equal Number of Occurrences",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
