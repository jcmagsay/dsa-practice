import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 674,
  slug: "longest-continuous-increasing-subsequence",
  title: "Longest Continuous Increasing Subsequence",
  difficulty: "easy",
  url: "https://leetcode.com/problems/longest-continuous-increasing-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
