import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1161,
  slug: "maximum-level-sum-of-a-binary-tree",
  title: "Maximum Level Sum of a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
