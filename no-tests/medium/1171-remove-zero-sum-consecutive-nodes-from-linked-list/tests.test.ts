import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1171,
  slug: "remove-zero-sum-consecutive-nodes-from-linked-list",
  title: "Remove Zero Sum Consecutive Nodes from Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
