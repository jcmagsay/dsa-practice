import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2359,
  slug: "find-closest-node-to-given-two-nodes",
  title: "Find Closest Node to Given Two Nodes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-closest-node-to-given-two-nodes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
