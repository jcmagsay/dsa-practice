import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1602,
  slug: "find-nearest-right-node-in-binary-tree",
  title: "Find Nearest Right Node in Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-nearest-right-node-in-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
