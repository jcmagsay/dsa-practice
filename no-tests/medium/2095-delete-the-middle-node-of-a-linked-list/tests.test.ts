import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2095,
  slug: "delete-the-middle-node-of-a-linked-list",
  title: "Delete the Middle Node of a Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
