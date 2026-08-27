import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1008,
  slug: "construct-binary-search-tree-from-preorder-traversal",
  title: "Construct Binary Search Tree from Preorder Traversal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
