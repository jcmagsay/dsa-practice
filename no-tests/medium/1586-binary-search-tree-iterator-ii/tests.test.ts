import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1586,
  slug: "binary-search-tree-iterator-ii",
  title: "Binary Search Tree Iterator II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-search-tree-iterator-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
