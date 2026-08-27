import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2186,
  slug: "minimum-number-of-steps-to-make-two-strings-anagram-ii",
  title: "Minimum Number of Steps to Make Two Strings Anagram II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
