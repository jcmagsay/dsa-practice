import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2034,
  slug: "stock-price-fluctuation",
  title: "Stock Price Fluctuation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/stock-price-fluctuation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
