import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1960,
  slug: "maximum-product-of-the-length-of-two-palindromic-substrings",
  title: "Maximum Product of the Length of Two Palindromic Substrings",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
