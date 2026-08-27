import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 105,
  slug: "construct-binary-tree-from-preorder-and-inorder-traversal",
  title: "Construct Binary Tree from Preorder and Inorder Traversal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
