import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 285,
  slug: "inorder-successor-in-bst",
  title: "Inorder Successor in BST",
  difficulty: "medium",
  url: "https://leetcode.com/problems/inorder-successor-in-bst/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
