import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 730,
  slug: "count-different-palindromic-subsequences",
  title: "Count Different Palindromic Subsequences",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-different-palindromic-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
