import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 987,
  slug: "vertical-order-traversal-of-a-binary-tree",
  title: "Vertical Order Traversal of a Binary Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
