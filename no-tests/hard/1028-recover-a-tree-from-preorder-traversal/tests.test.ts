import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1028,
  slug: "recover-a-tree-from-preorder-traversal",
  title: "Recover a Tree From Preorder Traversal",
  difficulty: "hard",
  url: "https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
