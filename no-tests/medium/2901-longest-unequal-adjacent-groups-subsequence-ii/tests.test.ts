import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2901,
  slug: "longest-unequal-adjacent-groups-subsequence-ii",
  title: "Longest Unequal Adjacent Groups Subsequence II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
