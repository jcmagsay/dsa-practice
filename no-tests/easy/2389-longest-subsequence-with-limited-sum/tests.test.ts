import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2389,
  slug: "longest-subsequence-with-limited-sum",
  title: "Longest Subsequence With Limited Sum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/longest-subsequence-with-limited-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
