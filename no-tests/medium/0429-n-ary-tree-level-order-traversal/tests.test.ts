import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 429,
  slug: "n-ary-tree-level-order-traversal",
  title: "N-ary Tree Level Order Traversal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/n-ary-tree-level-order-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
