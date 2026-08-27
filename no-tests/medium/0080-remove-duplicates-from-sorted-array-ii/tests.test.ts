import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 80,
  slug: "remove-duplicates-from-sorted-array-ii",
  title: "Remove Duplicates from Sorted Array II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
