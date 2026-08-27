import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1842,
  slug: "next-palindrome-using-same-digits",
  title: "Next Palindrome Using Same Digits",
  difficulty: "hard",
  url: "https://leetcode.com/problems/next-palindrome-using-same-digits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
