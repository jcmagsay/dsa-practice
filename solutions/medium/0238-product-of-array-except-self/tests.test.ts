import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 238,
  slug: "product-of-array-except-self",
  title: "Product of Array Except Self",
  difficulty: "medium",
  url: "https://leetcode.com/problems/product-of-array-except-self/",
  solve,
  tests: {
    obvious: [
      {
        name: "positive numbers",
        input: [[1, 2, 3, 4]],
        expected: [24, 12, 8, 6],
      },
    ],
    edgeCases: [
      {
        name: "one zero",
        input: [[-1, 1, 0, -3, 3]],
        expected: [0, 0, 9, 0, 0],
      },
      { name: "two zeroes", input: [[0, 2, 0, 4]], expected: [0, 0, 0, 0] },
      { name: "two entries", input: [[2, 3]], expected: [3, 2] },
    ],
  },
};
DsaSolutions.register(s);
