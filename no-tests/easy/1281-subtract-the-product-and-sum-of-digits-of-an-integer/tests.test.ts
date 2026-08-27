import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1281,
  slug: "subtract-the-product-and-sum-of-digits-of-an-integer",
  title: "Subtract the Product and Sum of Digits of an Integer",
  difficulty: "easy",
  url: "https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
