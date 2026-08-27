import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 334,
  slug: "increasing-triplet-subsequence",
  title: "Increasing Triplet Subsequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/increasing-triplet-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
