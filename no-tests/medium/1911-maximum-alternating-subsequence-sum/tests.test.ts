import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1911,
  slug: "maximum-alternating-subsequence-sum",
  title: "Maximum Alternating Subsequence Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-alternating-subsequence-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
