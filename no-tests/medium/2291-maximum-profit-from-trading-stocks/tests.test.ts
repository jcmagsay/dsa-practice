import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2291,
  slug: "maximum-profit-from-trading-stocks",
  title: "Maximum Profit From Trading Stocks",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-profit-from-trading-stocks/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
