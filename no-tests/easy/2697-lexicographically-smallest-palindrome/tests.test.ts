import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2697,
  slug: "lexicographically-smallest-palindrome",
  title: "Lexicographically Smallest Palindrome",
  difficulty: "easy",
  url: "https://leetcode.com/problems/lexicographically-smallest-palindrome/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
