import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1019,
  slug: "next-greater-node-in-linked-list",
  title: "Next Greater Node In Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/next-greater-node-in-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
