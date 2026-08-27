import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 491,
  slug: "non-decreasing-subsequences",
  title: "Non-decreasing Subsequences",
  difficulty: "medium",
  url: "https://leetcode.com/problems/non-decreasing-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
