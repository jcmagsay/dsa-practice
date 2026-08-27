import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 863,
  slug: "all-nodes-distance-k-in-binary-tree",
  title: "All Nodes Distance K in Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
