import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 549,
  slug: "binary-tree-longest-consecutive-sequence-ii",
  title: "Binary Tree Longest Consecutive Sequence II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-tree-longest-consecutive-sequence-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
