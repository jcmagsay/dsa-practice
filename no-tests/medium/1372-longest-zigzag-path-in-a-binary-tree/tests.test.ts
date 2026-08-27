import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1372,
  slug: "longest-zigzag-path-in-a-binary-tree",
  title: "Longest ZigZag Path in a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
