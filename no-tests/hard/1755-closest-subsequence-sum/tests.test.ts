import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1755,
  slug: "closest-subsequence-sum",
  title: "Closest Subsequence Sum",
  difficulty: "hard",
  url: "https://leetcode.com/problems/closest-subsequence-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
