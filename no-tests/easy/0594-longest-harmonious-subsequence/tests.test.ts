import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 594,
  slug: "longest-harmonious-subsequence",
  title: "Longest Harmonious Subsequence",
  difficulty: "easy",
  url: "https://leetcode.com/problems/longest-harmonious-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
