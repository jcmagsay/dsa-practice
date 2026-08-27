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
      {
        name: "unequal lengths with odd total",
        input: [
          [1, 2],
          [3, 4, 5],
        ],
        expected: 3,
      },
      {
        name: "separated value ranges",
        input: [
          [1, 2, 3],
          [10, 11, 12],
        ],
        expected: 6.5,
      },
      {
        name: "duplicates span the median",
        input: [
          [1, 2, 2],
          [2, 3],
        ],
        expected: 2,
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
      { name: "second array empty", input: [[2, 3], []], expected: 2.5 },
      {
        name: "opposite large values",
        input: [[-1_000_000], [1_000_000]],
        expected: 0,
      },
    ],
  },
};
DsaSolutions.register(s);
