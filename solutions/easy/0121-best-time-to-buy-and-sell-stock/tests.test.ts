import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 121,
  slug: "best-time-to-buy-and-sell-stock",
  title: "Best Time to Buy and Sell Stock",
  difficulty: "easy",
  url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
  solve,
  tests: {
    obvious: [
      { name: "maximum later sale", input: [[7, 1, 5, 3, 6, 4]], expected: 5 },
    ],
    edgeCases: [
      { name: "falling prices", input: [[7, 6, 4, 3, 1]], expected: 0 },
      { name: "one day", input: [[5]], expected: 0 },
      { name: "late minimum", input: [[2, 4, 1, 8]], expected: 7 },
    ],
  },
};
DsaSolutions.register(s);
