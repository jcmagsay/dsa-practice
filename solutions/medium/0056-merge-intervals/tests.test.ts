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
      {
        name: "leaves disjoint intervals unchanged",
        input: [
          [
            [1, 2],
            [4, 5],
            [7, 8],
          ],
        ],
        expected: [
          [1, 2],
          [4, 5],
          [7, 8],
        ],
      },
      {
        name: "merges a transitive overlap chain",
        input: [
          [
            [1, 3],
            [2, 5],
            [4, 8],
          ],
        ],
        expected: [[1, 8]],
      },
      {
        name: "merges intervals with the same start",
        input: [
          [
            [2, 4],
            [2, 8],
            [2, 3],
          ],
        ],
        expected: [[2, 8]],
      },
      {
        name: "produces multiple merged groups",
        input: [
          [
            [1, 5],
            [2, 3],
            [7, 9],
            [8, 12],
          ],
        ],
        expected: [
          [1, 5],
          [7, 12],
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
      { name: "single interval", input: [[[3, 7]]], expected: [[3, 7]] },
      {
        name: "zero-length interval touches another",
        input: [
          [
            [1, 1],
            [1, 2],
          ],
        ],
        expected: [[1, 2]],
      },
    ],
  },
};
DsaSolutions.register(s);
