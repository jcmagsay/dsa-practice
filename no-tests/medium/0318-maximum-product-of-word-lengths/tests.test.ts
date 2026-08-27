import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 318,
  slug: "maximum-product-of-word-lengths",
  title: "Maximum Product of Word Lengths",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-product-of-word-lengths/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
