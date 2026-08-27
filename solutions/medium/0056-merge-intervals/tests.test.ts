import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 56,
  slug: "merge-intervals",
  title: "Merge Intervals",
  difficulty: "medium",
  url: "https://leetcode.com/problems/merge-intervals/",
  solve,
  tests: {
    obvious: [
      {
        name: "overlap",
        input: [
          [
            [1, 3],
            [2, 6],
            [8, 10],
            [15, 18],
          ],
        ],
        expected: [
          [1, 6],
          [8, 10],
          [15, 18],
        ],
      },
    ],
    edgeCases: [
      {
        name: "touching endpoints",
        input: [
          [
            [1, 4],
            [4, 5],
          ],
        ],
        expected: [[1, 5]],
      },
      {
        name: "contained interval",
        input: [
          [
            [1, 10],
            [2, 3],
          ],
        ],
        expected: [[1, 10]],
      },
      {
        name: "unsorted input",
        input: [
          [
            [8, 10],
            [1, 4],
            [2, 3],
          ],
        ],
        expected: [
          [1, 4],
          [8, 10],
        ],
      },
    ],
  },
};
DsaSolutions.register(s);
