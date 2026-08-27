import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1771,
  slug: "maximize-palindrome-length-from-subsequences",
  title: "Maximize Palindrome Length From Subsequences",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
