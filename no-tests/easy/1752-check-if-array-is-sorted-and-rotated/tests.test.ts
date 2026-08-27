import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1752,
  slug: "check-if-array-is-sorted-and-rotated",
  title: "Check if Array Is Sorted and Rotated",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
