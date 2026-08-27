import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 114,
  slug: "flatten-binary-tree-to-linked-list",
  title: "Flatten Binary Tree to Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
