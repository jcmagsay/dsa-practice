import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1930,
  slug: "unique-length-3-palindromic-subsequences",
  title: "Unique Length-3 Palindromic Subsequences",
  difficulty: "medium",
  url: "https://leetcode.com/problems/unique-length-3-palindromic-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
