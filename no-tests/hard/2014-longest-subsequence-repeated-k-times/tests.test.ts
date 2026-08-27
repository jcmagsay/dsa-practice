import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2014,
  slug: "longest-subsequence-repeated-k-times",
  title: "Longest Subsequence Repeated k Times",
  difficulty: "hard",
  url: "https://leetcode.com/problems/longest-subsequence-repeated-k-times/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
