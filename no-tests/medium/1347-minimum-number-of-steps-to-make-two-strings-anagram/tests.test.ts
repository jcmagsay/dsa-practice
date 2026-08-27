import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1347,
  slug: "minimum-number-of-steps-to-make-two-strings-anagram",
  title: "Minimum Number of Steps to Make Two Strings Anagram",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
