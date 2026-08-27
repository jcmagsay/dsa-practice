import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1682,
  slug: "longest-palindromic-subsequence-ii",
  title: "Longest Palindromic Subsequence II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-palindromic-subsequence-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
