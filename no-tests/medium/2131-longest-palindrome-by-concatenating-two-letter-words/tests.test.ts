import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2131,
  slug: "longest-palindrome-by-concatenating-two-letter-words",
  title: "Longest Palindrome by Concatenating Two Letter Words",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
