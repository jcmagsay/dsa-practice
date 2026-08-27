import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 673,
  slug: "number-of-longest-increasing-subsequence",
  title: "Number of Longest Increasing Subsequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-longest-increasing-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
