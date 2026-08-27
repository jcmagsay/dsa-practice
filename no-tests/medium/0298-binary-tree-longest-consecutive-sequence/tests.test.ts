import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 298,
  slug: "binary-tree-longest-consecutive-sequence",
  title: "Binary Tree Longest Consecutive Sequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
