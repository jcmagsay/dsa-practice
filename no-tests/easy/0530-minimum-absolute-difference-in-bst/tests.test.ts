import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 530,
  slug: "minimum-absolute-difference-in-bst",
  title: "Minimum Absolute Difference in BST",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-absolute-difference-in-bst/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
