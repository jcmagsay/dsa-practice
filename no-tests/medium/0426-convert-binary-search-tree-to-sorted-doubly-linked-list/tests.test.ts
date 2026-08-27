import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 426,
  slug: "convert-binary-search-tree-to-sorted-doubly-linked-list",
  title: "Convert Binary Search Tree to Sorted Doubly Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
