import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 430,
  slug: "flatten-a-multilevel-doubly-linked-list",
  title: "Flatten a Multilevel Doubly Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
