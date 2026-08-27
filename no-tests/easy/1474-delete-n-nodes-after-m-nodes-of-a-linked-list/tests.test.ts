import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1474,
  slug: "delete-n-nodes-after-m-nodes-of-a-linked-list",
  title: "Delete N Nodes After M Nodes of a Linked List",
  difficulty: "easy",
  url: "https://leetcode.com/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
