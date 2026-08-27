import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 188,
  slug: "best-time-to-buy-and-sell-stock-iv",
  title: "Best Time to Buy and Sell Stock IV",
  difficulty: "hard",
  url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
