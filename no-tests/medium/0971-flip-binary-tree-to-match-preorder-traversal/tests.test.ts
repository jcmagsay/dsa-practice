import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 971,
  slug: "flip-binary-tree-to-match-preorder-traversal",
  title: "Flip Binary Tree To Match Preorder Traversal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/flip-binary-tree-to-match-preorder-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
