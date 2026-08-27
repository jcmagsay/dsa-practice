import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 237,
  slug: "delete-node-in-a-linked-list",
  title: "Delete Node in a Linked List",
  difficulty: "easy",
  url: "https://leetcode.com/problems/delete-node-in-a-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
