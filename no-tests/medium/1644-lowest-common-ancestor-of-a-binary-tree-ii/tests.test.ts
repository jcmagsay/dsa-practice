import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1644,
  slug: "lowest-common-ancestor-of-a-binary-tree-ii",
  title: "Lowest Common Ancestor of a Binary Tree II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
