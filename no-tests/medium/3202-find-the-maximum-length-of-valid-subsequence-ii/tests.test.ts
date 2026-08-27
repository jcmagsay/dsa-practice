import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3202,
  slug: "find-the-maximum-length-of-valid-subsequence-ii",
  title: "Find the Maximum Length of Valid Subsequence II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
