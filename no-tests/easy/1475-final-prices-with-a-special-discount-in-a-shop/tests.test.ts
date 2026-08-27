import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1475,
  slug: "final-prices-with-a-special-discount-in-a-shop",
  title: "Final Prices With a Special Discount in a Shop",
  difficulty: "easy",
  url: "https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
