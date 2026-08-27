import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1265,
  slug: "print-immutable-linked-list-in-reverse",
  title: "Print Immutable Linked List in Reverse",
  difficulty: "medium",
  url: "https://leetcode.com/problems/print-immutable-linked-list-in-reverse/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
