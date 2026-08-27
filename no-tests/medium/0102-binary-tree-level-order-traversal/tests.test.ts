import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 102,
  slug: "binary-tree-level-order-traversal",
  title: "Binary Tree Level Order Traversal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
