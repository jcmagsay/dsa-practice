import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 905,
  slug: "sort-array-by-parity",
  title: "Sort Array By Parity",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sort-array-by-parity/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
