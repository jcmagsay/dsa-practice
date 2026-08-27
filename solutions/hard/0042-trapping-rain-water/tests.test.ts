import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 42,
  slug: "trapping-rain-water",
  title: "Trapping Rain Water",
  difficulty: "hard",
  url: "https://leetcode.com/problems/trapping-rain-water/",
  solve,
  tests: {
    obvious: [
      {
        name: "classic basin",
        input: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]],
        expected: 6,
      },
      { name: "deep uneven basin", input: [[3, 0, 2, 0, 4]], expected: 7 },
      { name: "single valley", input: [[2, 0, 2]], expected: 2 },
      {
        name: "descending walls retain a pocket",
        input: [[5, 4, 1, 2]],
        expected: 1,
      },
      { name: "two unit basins", input: [[1, 0, 1, 0, 1]], expected: 2 },
    ],
    edgeCases: [
      { name: "empty", input: [[]], expected: 0 },
      { name: "monotonic", input: [[1, 2, 3, 4]], expected: 0 },
      { name: "wide basin", input: [[4, 2, 0, 3, 2, 5]], expected: 9 },
      { name: "flat", input: [[2, 2, 2]], expected: 0 },
      { name: "single bar", input: [[5]], expected: 0 },
    ],
  },
};
DsaSolutions.register(s);
