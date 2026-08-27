import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2900,
  slug: "longest-unequal-adjacent-groups-subsequence-i",
  title: "Longest Unequal Adjacent Groups Subsequence I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
