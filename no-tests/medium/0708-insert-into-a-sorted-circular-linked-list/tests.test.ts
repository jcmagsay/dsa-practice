import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 708,
  slug: "insert-into-a-sorted-circular-linked-list",
  title: "Insert into a Sorted Circular Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/insert-into-a-sorted-circular-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
