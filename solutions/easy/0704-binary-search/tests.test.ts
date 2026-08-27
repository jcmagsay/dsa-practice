import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 704,
  slug: "binary-search",
  title: "Binary Search",
  difficulty: "easy",
  url: "https://leetcode.com/problems/binary-search/",
  solve,
  tests: {
    obvious: [
      { name: "target present", input: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { name: "target is first", input: [[1, 3, 5, 7, 9], 1], expected: 0 },
      { name: "target is last", input: [[1, 3, 5, 7, 9], 9], expected: 4 },
      {
        name: "finds a negative target",
        input: [[-10, -4, 0, 6, 12], -4],
        expected: 1,
      },
      { name: "target is middle", input: [[2, 4, 6, 8, 10], 6], expected: 2 },
    ],
    edgeCases: [
      { name: "target absent", input: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { name: "single match", input: [[5], 5], expected: 0 },
      { name: "single miss", input: [[5], -5], expected: -1 },
      { name: "target below two elements", input: [[2, 4], 1], expected: -1 },
      { name: "target above two elements", input: [[2, 4], 5], expected: -1 },
    ],
  },
};
DsaSolutions.register(s);
