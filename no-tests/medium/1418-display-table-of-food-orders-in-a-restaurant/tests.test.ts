import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1418,
  slug: "display-table-of-food-orders-in-a-restaurant",
  title: "Display Table of Food Orders in a Restaurant",
  difficulty: "medium",
  url: "https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
