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
      { name: "steadily rising prices", input: [[1, 2, 3, 4, 5]], expected: 4 },
      { name: "two-day profit", input: [[2, 9]], expected: 7 },
      {
        name: "best valley precedes later peak",
        input: [[3, 2, 6, 5, 0, 3]],
        expected: 4,
      },
      {
        name: "small repeated opportunity",
        input: [[2, 1, 2, 0, 1]],
        expected: 1,
      },
    ],
    edgeCases: [
      { name: "falling prices", input: [[7, 6, 4, 3, 1]], expected: 0 },
      { name: "one day", input: [[5]], expected: 0 },
      { name: "late minimum", input: [[2, 4, 1, 8]], expected: 7 },
      { name: "equal prices", input: [[5, 5, 5, 5]], expected: 0 },
      {
        name: "minimum then maximum allowed price",
        input: [[0, 10000]],
        expected: 10000,
      },
    ],
  },
};
DsaSolutions.register(s);
