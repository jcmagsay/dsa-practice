import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1913,
  slug: "maximum-product-difference-between-two-pairs",
  title: "Maximum Product Difference Between Two Pairs",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-product-difference-between-two-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
