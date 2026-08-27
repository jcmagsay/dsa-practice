import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2458,
  slug: "height-of-binary-tree-after-subtree-removal-queries",
  title: "Height of Binary Tree After Subtree Removal Queries",
  difficulty: "hard",
  url: "https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
