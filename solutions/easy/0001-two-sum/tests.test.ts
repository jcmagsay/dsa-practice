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
      {
        name: "finds the pair at the beginning",
        input: [[2, 7, 11, 15], 9],
        expected: [0, 1],
      },
      {
        name: "finds a non-adjacent pair",
        input: [[3, 2, 4], 7],
        expected: [0, 2],
      },
      {
        name: "finds the pair at the end",
        input: [[1, 4, 6, 10], 16],
        expected: [2, 3],
      },
      {
        name: "ignores larger unrelated values",
        input: [[8, 2, 11, 7], 9],
        expected: [1, 3],
      },
      {
        name: "uses a pair after several misses",
        input: [[14, 3, 6, 20], 26],
        expected: [2, 3],
      },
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
      {
        name: "uses two distinct zero entries",
        input: [[0, 4, 3, 0], 0],
        expected: [0, 3],
      },
      {
        name: "finds two negative values",
        input: [[-10, -3, 5, 8], -13],
        expected: [0, 1],
      },
      {
        name: "finds a pair at the final two indices",
        input: [[1, 2, 3, 4, 99], 103],
        expected: [3, 4],
      },
      {
        name: "supports opposite constraint-boundary values",
        input: [[-1_000_000_000, 17, 42, 1_000_000_000], 0],
        expected: [0, 3],
      },
      {
        name: "does not reuse a single matching value",
        input: [[5, 75, 25, 10, -5], 20],
        expected: [2, 4],
      },
    ],
  },
  normalize: (indices) => [...indices].sort((a, b) => a - b),
};
DsaSolutions.register(s);
