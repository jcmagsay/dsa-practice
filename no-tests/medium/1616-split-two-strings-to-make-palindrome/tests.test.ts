import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1616,
  slug: "split-two-strings-to-make-palindrome",
  title: "Split Two Strings to Make Palindrome",
  difficulty: "medium",
  url: "https://leetcode.com/problems/split-two-strings-to-make-palindrome/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
