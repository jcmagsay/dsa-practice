import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 955,
  slug: "delete-columns-to-make-sorted-ii",
  title: "Delete Columns to Make Sorted II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/delete-columns-to-make-sorted-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
