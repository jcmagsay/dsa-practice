import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 109,
  slug: "convert-sorted-list-to-binary-search-tree",
  title: "Convert Sorted List to Binary Search Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
