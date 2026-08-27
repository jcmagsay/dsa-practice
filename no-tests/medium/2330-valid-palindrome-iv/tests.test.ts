import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2330,
  slug: "valid-palindrome-iv",
  title: "Valid Palindrome IV",
  difficulty: "medium",
  url: "https://leetcode.com/problems/valid-palindrome-iv/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
