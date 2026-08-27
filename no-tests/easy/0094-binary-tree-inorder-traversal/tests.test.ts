import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 94,
  slug: "binary-tree-inorder-traversal",
  title: "Binary Tree Inorder Traversal",
  difficulty: "easy",
  url: "https://leetcode.com/problems/binary-tree-inorder-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
