import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2542,
  slug: "maximum-subsequence-score",
  title: "Maximum Subsequence Score",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-subsequence-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
