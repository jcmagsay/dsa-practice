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
    ],
    edgeCases: [
      { name: "two lines", input: [[1, 1]], expected: 1 },
      { name: "outer lines win", input: [[4, 3, 2, 1, 4]], expected: 16 },
      { name: "narrow tall lines", input: [[1, 2, 4, 3]], expected: 4 },
    ],
  },
};
DsaSolutions.register(s);
