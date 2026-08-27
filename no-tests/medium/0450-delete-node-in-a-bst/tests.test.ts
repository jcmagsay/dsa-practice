import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 450,
  slug: "delete-node-in-a-bst",
  title: "Delete Node in a BST",
  difficulty: "medium",
  url: "https://leetcode.com/problems/delete-node-in-a-bst/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
