import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1448,
  slug: "count-good-nodes-in-binary-tree",
  title: "Count Good Nodes in Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
