import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 83,
  slug: "remove-duplicates-from-sorted-list",
  title: "Remove Duplicates from Sorted List",
  difficulty: "easy",
  url: "https://leetcode.com/problems/remove-duplicates-from-sorted-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
