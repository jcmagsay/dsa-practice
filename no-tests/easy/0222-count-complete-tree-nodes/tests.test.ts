import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 222,
  slug: "count-complete-tree-nodes",
  title: "Count Complete Tree Nodes",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-complete-tree-nodes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
