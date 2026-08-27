import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1721,
  slug: "swapping-nodes-in-a-linked-list",
  title: "Swapping Nodes in a Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/swapping-nodes-in-a-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
