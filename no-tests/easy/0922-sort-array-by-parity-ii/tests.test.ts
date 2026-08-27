import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 922,
  slug: "sort-array-by-parity-ii",
  title: "Sort Array By Parity II",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sort-array-by-parity-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
