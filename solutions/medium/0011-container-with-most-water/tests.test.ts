import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 11,
  slug: "container-with-most-water",
  title: "Container With Most Water",
  difficulty: "medium",
  url: "https://leetcode.com/problems/container-with-most-water/",
  solve,
  tests: {
    obvious: [
      { name: "classic", input: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 },
      { name: "three lines", input: [[1, 2, 1]], expected: 2 },
      { name: "equal heights", input: [[2, 2, 2, 2]], expected: 6 },
      { name: "matching outer walls", input: [[5, 1, 5]], expected: 10 },
      {
        name: "wide tall pair beats closer walls",
        input: [[3, 9, 3, 4, 7, 2, 12, 6]],
        expected: 45,
      },
    ],
    edgeCases: [
      { name: "two lines", input: [[1, 1]], expected: 1 },
      { name: "outer lines win", input: [[4, 3, 2, 1, 4]], expected: 16 },
      { name: "narrow tall lines", input: [[1, 2, 4, 3]], expected: 4 },
      { name: "all zero heights", input: [[0, 0, 0]], expected: 0 },
      {
        name: "maximum heights separated by zero",
        input: [[10000, 0, 10000]],
        expected: 20000,
      },
    ],
  },
};
DsaSolutions.register(s);
