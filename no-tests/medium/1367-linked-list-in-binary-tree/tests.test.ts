import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1367,
  slug: "linked-list-in-binary-tree",
  title: "Linked List in Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/linked-list-in-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
