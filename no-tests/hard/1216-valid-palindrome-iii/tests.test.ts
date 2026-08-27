import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1216,
  slug: "valid-palindrome-iii",
  title: "Valid Palindrome III",
  difficulty: "hard",
  url: "https://leetcode.com/problems/valid-palindrome-iii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
