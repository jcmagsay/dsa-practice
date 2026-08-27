import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 663,
  slug: "equal-tree-partition",
  title: "Equal Tree Partition",
  difficulty: "medium",
  url: "https://leetcode.com/problems/equal-tree-partition/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
