import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3217,
  slug: "delete-nodes-from-linked-list-present-in-array",
  title: "Delete Nodes From Linked List Present in Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
