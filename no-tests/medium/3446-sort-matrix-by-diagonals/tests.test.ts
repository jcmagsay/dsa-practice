import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3446,
  slug: "sort-matrix-by-diagonals",
  title: "Sort Matrix by Diagonals",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sort-matrix-by-diagonals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
