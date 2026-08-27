import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 235,
  slug: "lowest-common-ancestor-of-a-binary-search-tree",
  title: "Lowest Common Ancestor of a Binary Search Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
