import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1190,
  slug: "reverse-substrings-between-each-pair-of-parentheses",
  title: "Reverse Substrings Between Each Pair of Parentheses",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
