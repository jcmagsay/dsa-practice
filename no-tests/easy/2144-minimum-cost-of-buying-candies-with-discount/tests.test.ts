import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2144,
  slug: "minimum-cost-of-buying-candies-with-discount",
  title: "Minimum Cost of Buying Candies With Discount",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
