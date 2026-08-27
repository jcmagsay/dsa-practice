import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1312,
  slug: "minimum-insertion-steps-to-make-a-string-palindrome",
  title: "Minimum Insertion Steps to Make a String Palindrome",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
