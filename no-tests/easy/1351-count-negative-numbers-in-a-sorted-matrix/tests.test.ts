import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1351,
  slug: "count-negative-numbers-in-a-sorted-matrix",
  title: "Count Negative Numbers in a Sorted Matrix",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
