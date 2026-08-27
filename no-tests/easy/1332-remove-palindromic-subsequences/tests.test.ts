import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1332,
  slug: "remove-palindromic-subsequences",
  title: "Remove Palindromic Subsequences",
  difficulty: "easy",
  url: "https://leetcode.com/problems/remove-palindromic-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
