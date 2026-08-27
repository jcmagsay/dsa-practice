import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 270,
  slug: "closest-binary-search-tree-value",
  title: "Closest Binary Search Tree Value",
  difficulty: "easy",
  url: "https://leetcode.com/problems/closest-binary-search-tree-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
