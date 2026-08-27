import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 103,
  slug: "binary-tree-zigzag-level-order-traversal",
  title: "Binary Tree Zigzag Level Order Traversal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
