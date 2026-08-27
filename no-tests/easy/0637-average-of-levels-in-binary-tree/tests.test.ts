import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 637,
  slug: "average-of-levels-in-binary-tree",
  title: "Average of Levels in Binary Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/average-of-levels-in-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
