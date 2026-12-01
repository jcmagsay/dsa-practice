import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2951,
  slug: "find-the-peaks",
  title: "Find the Peaks",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-peaks/",
  solve,
  argumentNames: ["mountain"],
  normalize: (peaks) => [...peaks].sort((a, b) => a - b),
  tests: {
    obvious: [
      {
        name: "official example: a tie at the right endpoint",
        input: [[2, 4, 4]],
        expected: [],
      },
      {
        name: "official example: two peaks of different heights",
        input: [[1, 4, 3, 8, 5]],
        expected: [1, 3],
        rationale: "The heights 4 and 8 are peaks at zero-based indices 1 and 3.",
      },
      {
        name: "finds one peak after a long climb",
        input: [[1, 2, 3, 7, 5]],
        expected: [3],
      },
      {
        name: "finds no peaks in a strictly descending array",
        input: [[9, 7, 5, 3, 1]],
        expected: [],
      },
      {
        name: "finds two strict peaks and skips endpoints and a plateau",
        input: [[9, 1, 4, 2, 5, 5, 1, 6, 2, 8]],
        expected: [2, 7],
      },
    ],
    edgeCases: [
      {
        name: "finds the only interior peak at minimum length",
        input: [[1, 100, 1]],
        expected: [1],
      },
      {
        name: "rejects a candidate tied with its left neighbor",
        input: [[4, 4, 2]],
        expected: [],
      },
      {
        name: "finds no peaks when the entire array is flat",
        input: [[100, 100, 100, 100, 100]],
        expected: [],
      },
      {
        name: "skips equal runs and resumes checking at the next rise",
        input: [[1, 7, 7, 7, 2, 6, 3, 3, 8, 8, 1, 5, 2]],
        expected: [5, 11],
        rationale:
          "The lower isolated summits qualify even though taller plateaus occur before and between them.",
      },
      {
        name: "finds every interior high in a maximum-length alternating array",
        input: [Array.from({ length: 50 }, () => [100, 1]).flat()],
        expected: Array.from({ length: 49 }, (_, index) => 2 * (index + 1)),
        rationale:
          "Every even index after zero is a strict peak, including the last interior index.",
      },
    ],
  },
};

DsaSolutions.register(solution);
