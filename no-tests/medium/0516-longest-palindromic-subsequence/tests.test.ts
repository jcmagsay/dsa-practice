import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 516,
  slug: "longest-palindromic-subsequence",
  title: "Longest Palindromic Subsequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-palindromic-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
