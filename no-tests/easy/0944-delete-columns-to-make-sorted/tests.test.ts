import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 944,
  slug: "delete-columns-to-make-sorted",
  title: "Delete Columns to Make Sorted",
  difficulty: "easy",
  url: "https://leetcode.com/problems/delete-columns-to-make-sorted/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
