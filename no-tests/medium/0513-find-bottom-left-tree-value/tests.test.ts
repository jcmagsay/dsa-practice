import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 513,
  slug: "find-bottom-left-tree-value",
  title: "Find Bottom Left Tree Value",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-bottom-left-tree-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
