import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3157,
  slug: "find-the-level-of-tree-with-minimum-sum",
  title: "Find the Level of Tree with Minimum Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-level-of-tree-with-minimum-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
