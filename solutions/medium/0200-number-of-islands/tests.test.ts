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
    ],
  },
};
DsaSolutions.register(s);
