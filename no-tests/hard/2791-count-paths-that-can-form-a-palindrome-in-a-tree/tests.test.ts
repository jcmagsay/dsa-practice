import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2791,
  slug: "count-paths-that-can-form-a-palindrome-in-a-tree",
  title: "Count Paths That Can Form a Palindrome in a Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
