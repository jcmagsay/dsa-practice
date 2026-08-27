import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 653,
  slug: "two-sum-iv-input-is-a-bst",
  title: "Two Sum IV - Input is a BST",
  difficulty: "easy",
  url: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
