import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1333,
  slug: "filter-restaurants-by-vegan-friendly-price-and-distance",
  title: "Filter Restaurants by Vegan-Friendly, Price and Distance",
  difficulty: "medium",
  url: "https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
