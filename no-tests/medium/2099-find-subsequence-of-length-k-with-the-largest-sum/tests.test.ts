import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2099,
  slug: "find-subsequence-of-length-k-with-the-largest-sum",
  title: "Find Subsequence of Length K With the Largest Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
