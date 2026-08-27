import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 207,
  slug: "course-schedule",
  title: "Course Schedule",
  difficulty: "medium",
  url: "https://leetcode.com/problems/course-schedule/",
  solve,
  tests: {
    obvious: [
      { name: "acyclic", input: [2, [[1, 0]]], expected: true },
      {
        name: "cycle",
        input: [
          2,
          [
            [1, 0],
            [0, 1],
          ],
        ],
        expected: false,
      },
      {
        name: "dependency chain",
        input: [
          4,
          [
            [1, 0],
            [2, 1],
            [3, 2],
          ],
        ],
        expected: true,
      },
      {
        name: "three-course cycle",
        input: [
          3,
          [
            [1, 0],
            [2, 1],
            [0, 2],
          ],
        ],
        expected: false,
      },
      {
        name: "multiple acyclic components",
        input: [
          5,
          [
            [1, 0],
            [3, 2],
            [4, 2],
          ],
        ],
        expected: true,
      },
    ],
    edgeCases: [
      { name: "no prerequisites", input: [3, []], expected: true },
      {
        name: "disconnected cycle",
        input: [
          4,
          [
            [1, 0],
            [2, 3],
            [3, 2],
          ],
        ],
        expected: false,
      },
      {
        name: "diamond dependency",
        input: [
          4,
          [
            [1, 0],
            [2, 0],
            [3, 1],
            [3, 2],
          ],
        ],
        expected: true,
      },
      { name: "self dependency", input: [1, [[0, 0]]], expected: false },
      { name: "single course", input: [1, []], expected: true },
    ],
  },
};
DsaSolutions.register(s);
