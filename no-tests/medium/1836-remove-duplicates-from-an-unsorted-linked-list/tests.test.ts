import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1836,
  slug: "remove-duplicates-from-an-unsorted-linked-list",
  title: "Remove Duplicates From an Unsorted Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-duplicates-from-an-unsorted-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
