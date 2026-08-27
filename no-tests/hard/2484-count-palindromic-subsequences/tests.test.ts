import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2484,
  slug: "count-palindromic-subsequences",
  title: "Count Palindromic Subsequences",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-palindromic-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
