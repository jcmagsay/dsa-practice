import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 680,
  slug: "valid-palindrome-ii",
  title: "Valid Palindrome II",
  difficulty: "easy",
  url: "https://leetcode.com/problems/valid-palindrome-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
