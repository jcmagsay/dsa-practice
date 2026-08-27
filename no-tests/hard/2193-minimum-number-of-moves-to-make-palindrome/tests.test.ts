import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2193,
  slug: "minimum-number-of-moves-to-make-palindrome",
  title: "Minimum Number of Moves to Make Palindrome",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
