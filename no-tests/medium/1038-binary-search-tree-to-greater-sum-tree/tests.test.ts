import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1038,
  slug: "binary-search-tree-to-greater-sum-tree",
  title: "Binary Search Tree to Greater Sum Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
