import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1940,
  slug: "longest-common-subsequence-between-sorted-arrays",
  title: "Longest Common Subsequence Between Sorted Arrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-common-subsequence-between-sorted-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
