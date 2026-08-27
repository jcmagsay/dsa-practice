import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1373,
  slug: "maximum-sum-bst-in-binary-tree",
  title: "Maximum Sum BST in Binary Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
