import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2387,
  slug: "median-of-a-row-wise-sorted-matrix",
  title: "Median of a Row Wise Sorted Matrix",
  difficulty: "medium",
  url: "https://leetcode.com/problems/median-of-a-row-wise-sorted-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
