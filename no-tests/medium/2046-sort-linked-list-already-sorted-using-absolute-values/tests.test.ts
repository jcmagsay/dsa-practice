import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2046,
  slug: "sort-linked-list-already-sorted-using-absolute-values",
  title: "Sort Linked List Already Sorted Using Absolute Values",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sort-linked-list-already-sorted-using-absolute-values/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
