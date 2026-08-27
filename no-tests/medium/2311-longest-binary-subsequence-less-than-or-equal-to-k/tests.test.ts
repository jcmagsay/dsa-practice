import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2311,
  slug: "longest-binary-subsequence-less-than-or-equal-to-k",
  title: "Longest Binary Subsequence Less Than or Equal to K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
