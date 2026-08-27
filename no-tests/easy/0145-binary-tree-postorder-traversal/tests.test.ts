import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 145,
  slug: "binary-tree-postorder-traversal",
  title: "Binary Tree Postorder Traversal",
  difficulty: "easy",
  url: "https://leetcode.com/problems/binary-tree-postorder-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
