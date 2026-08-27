import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2370,
  slug: "longest-ideal-subsequence",
  title: "Longest Ideal Subsequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-ideal-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
