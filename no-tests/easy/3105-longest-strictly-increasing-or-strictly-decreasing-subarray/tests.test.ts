import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3105,
  slug: "longest-strictly-increasing-or-strictly-decreasing-subarray",
  title: "Longest Strictly Increasing or Strictly Decreasing Subarray",
  difficulty: "easy",
  url: "https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
