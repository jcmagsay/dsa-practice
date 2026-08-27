import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2108,
  slug: "find-first-palindromic-string-in-the-array",
  title: "Find First Palindromic String in the Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-first-palindromic-string-in-the-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
