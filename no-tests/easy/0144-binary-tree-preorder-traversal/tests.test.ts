import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 144,
  slug: "binary-tree-preorder-traversal",
  title: "Binary Tree Preorder Traversal",
  difficulty: "easy",
  url: "https://leetcode.com/problems/binary-tree-preorder-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
