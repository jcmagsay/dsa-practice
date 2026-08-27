import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 300,
  slug: "longest-increasing-subsequence",
  title: "Longest Increasing Subsequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-increasing-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
