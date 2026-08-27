import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 510,
  slug: "inorder-successor-in-bst-ii",
  title: "Inorder Successor in BST II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/inorder-successor-in-bst-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
