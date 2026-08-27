import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 333,
  slug: "largest-bst-subtree",
  title: "Largest BST Subtree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-bst-subtree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
