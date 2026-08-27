import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 590,
  slug: "n-ary-tree-postorder-traversal",
  title: "N-ary Tree Postorder Traversal",
  difficulty: "easy",
  url: "https://leetcode.com/problems/n-ary-tree-postorder-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
