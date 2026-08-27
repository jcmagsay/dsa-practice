import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2471,
  slug: "minimum-number-of-operations-to-sort-a-binary-tree-by-level",
  title: "Minimum Number of Operations to Sort a Binary Tree by Level",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
