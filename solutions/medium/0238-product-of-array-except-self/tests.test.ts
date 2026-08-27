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
      {
        name: "mixed signs without zero",
        input: [[-1, 1, -3, 3]],
        expected: [-9, 9, -3, 3],
      },
      {
        name: "three positive factors",
        input: [[2, 3, 5]],
        expected: [15, 10, 6],
      },
      { name: "all ones", input: [[1, 1, 1]], expected: [1, 1, 1] },
      {
        name: "three negative factors",
        input: [[-2, -3, -4]],
        expected: [12, 8, 6],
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
      {
        name: "zero at first index",
        input: [[0, 1, 2, 3]],
        expected: [6, 0, 0, 0],
      },
      {
        name: "ones preserve alternating signs",
        input: [[-1, 1, 1, -1]],
        expected: [-1, 1, 1, -1],
      },
    ],
  },
};
DsaSolutions.register(s);
