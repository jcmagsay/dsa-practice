import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 108,
  slug: "convert-sorted-array-to-binary-search-tree",
  title: "Convert Sorted Array to Binary Search Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
