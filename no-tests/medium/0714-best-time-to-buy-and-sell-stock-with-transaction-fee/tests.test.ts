import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 714,
  slug: "best-time-to-buy-and-sell-stock-with-transaction-fee",
  title: "Best Time to Buy and Sell Stock with Transaction Fee",
  difficulty: "medium",
  url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
