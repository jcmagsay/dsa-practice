import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2002,
  slug: "maximum-product-of-the-length-of-two-palindromic-subsequences",
  title: "Maximum Product of the Length of Two Palindromic Subsequences",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
