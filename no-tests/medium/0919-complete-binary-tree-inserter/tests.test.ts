import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 919,
  slug: "complete-binary-tree-inserter",
  title: "Complete Binary Tree Inserter",
  difficulty: "medium",
  url: "https://leetcode.com/problems/complete-binary-tree-inserter/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
