import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2196,
  slug: "create-binary-tree-from-descriptions",
  title: "Create Binary Tree From Descriptions",
  difficulty: "medium",
  url: "https://leetcode.com/problems/create-binary-tree-from-descriptions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
