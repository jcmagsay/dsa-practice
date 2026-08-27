import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2487,
  slug: "remove-nodes-from-linked-list",
  title: "Remove Nodes From Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-nodes-from-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
