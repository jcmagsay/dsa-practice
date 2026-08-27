import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 1,
  slug: "two-sum",
  title: "Two Sum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/two-sum/",
  solve,
  tests: {
    obvious: [
      { name: "finds a pair", input: [[2, 7, 11, 15], 9], expected: [0, 1] },
    ],
    edgeCases: [
      {
        name: "supports negatives",
        input: [[-3, 4, 3, 90], 0],
        expected: [0, 2],
      },
      {
        name: "uses distinct duplicates",
        input: [[3, 3], 6],
        expected: [0, 1],
      },
    ],
  },
};
DsaSolutions.register(s);
