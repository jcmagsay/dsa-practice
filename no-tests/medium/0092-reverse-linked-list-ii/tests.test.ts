import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 92,
  slug: "reverse-linked-list-ii",
  title: "Reverse Linked List II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reverse-linked-list-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
