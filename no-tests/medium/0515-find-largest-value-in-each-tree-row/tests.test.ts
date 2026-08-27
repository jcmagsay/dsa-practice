import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 515,
  slug: "find-largest-value-in-each-tree-row",
  title: "Find Largest Value in Each Tree Row",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-largest-value-in-each-tree-row/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
