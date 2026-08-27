import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2407,
  slug: "longest-increasing-subsequence-ii",
  title: "Longest Increasing Subsequence II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/longest-increasing-subsequence-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
