import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1177,
  slug: "can-make-palindrome-from-substring",
  title: "Can Make Palindrome from Substring",
  difficulty: "medium",
  url: "https://leetcode.com/problems/can-make-palindrome-from-substring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
