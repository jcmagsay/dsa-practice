import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 200,
  slug: "number-of-islands",
  title: "Number of Islands",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-islands/",
  solve,
  tests: {
    obvious: [
      {
        name: "connected land",
        input: [
          [
            ["1", "1", "0"],
            ["1", "0", "0"],
            ["0", "0", "1"],
          ],
        ],
        expected: 2,
      },
      {
        name: "all land is one island",
        input: [
          [
            ["1", "1"],
            ["1", "1"],
          ],
        ],
        expected: 1,
      },
      {
        name: "alternating land in one row",
        input: [[["1", "0", "1", "0", "1"]]],
        expected: 3,
      },
      {
        name: "bent path remains connected",
        input: [
          [
            ["1", "0", "0"],
            ["1", "1", "0"],
            ["0", "1", "1"],
          ],
        ],
        expected: 1,
      },
      {
        name: "counts separated clusters",
        input: [
          [
            ["1", "1", "0", "0"],
            ["0", "0", "1", "0"],
            ["1", "0", "1", "1"],
          ],
        ],
        expected: 3,
      },
    ],
    edgeCases: [
      {
        name: "all water",
        input: [
          [
            ["0", "0"],
            ["0", "0"],
          ],
        ],
        expected: 0,
      },
      {
        name: "diagonal is separate",
        input: [
          [
            ["1", "0"],
            ["0", "1"],
          ],
        ],
        expected: 2,
      },
      { name: "one cell", input: [[["1"]]], expected: 1 },
      { name: "single water cell", input: [[["0"]]], expected: 0 },
      {
        name: "checkerboard uses no diagonal connections",
        input: [
          [
            ["1", "0", "1"],
            ["0", "1", "0"],
            ["1", "0", "1"],
          ],
        ],
        expected: 5,
      },
    ],
  },
};
DsaSolutions.register(s);
