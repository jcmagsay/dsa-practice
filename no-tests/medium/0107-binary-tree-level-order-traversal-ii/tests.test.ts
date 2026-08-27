import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 107,
  slug: "binary-tree-level-order-traversal-ii",
  title: "Binary Tree Level Order Traversal II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-tree-level-order-traversal-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
