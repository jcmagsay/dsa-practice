import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 960,
  slug: "delete-columns-to-make-sorted-iii",
  title: "Delete Columns to Make Sorted III",
  difficulty: "hard",
  url: "https://leetcode.com/problems/delete-columns-to-make-sorted-iii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
