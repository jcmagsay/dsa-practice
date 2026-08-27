import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 4,
  slug: "median-of-two-sorted-arrays",
  title: "Median of Two Sorted Arrays",
  difficulty: "hard",
  url: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
  solve,
  tests: {
    obvious: [
      { name: "odd total", input: [[1, 3], [2]], expected: 2 },
      {
        name: "even total",
        input: [
          [1, 2],
          [3, 4],
        ],
        expected: 2.5,
      },
    ],
    edgeCases: [
      { name: "first empty", input: [[], [1]], expected: 1 },
      {
        name: "partition at boundary",
        input: [
          [0, 0],
          [0, 0],
        ],
        expected: 0,
      },
      {
        name: "negative values",
        input: [
          [-5, -3],
          [-4, -2],
        ],
        expected: -3.5,
      },
    ],
  },
};
DsaSolutions.register(s);
