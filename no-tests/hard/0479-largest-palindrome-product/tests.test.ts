import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 479,
  slug: "largest-palindrome-product",
  title: "Largest Palindrome Product",
  difficulty: "hard",
  url: "https://leetcode.com/problems/largest-palindrome-product/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
