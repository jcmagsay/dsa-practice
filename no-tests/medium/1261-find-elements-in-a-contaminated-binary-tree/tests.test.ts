import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1261,
  slug: "find-elements-in-a-contaminated-binary-tree",
  title: "Find Elements in a Contaminated Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-elements-in-a-contaminated-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
