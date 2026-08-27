import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1339,
  slug: "maximum-product-of-splitted-binary-tree",
  title: "Maximum Product of Splitted Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
