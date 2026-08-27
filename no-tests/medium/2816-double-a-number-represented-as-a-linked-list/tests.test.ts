import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2816,
  slug: "double-a-number-represented-as-a-linked-list",
  title: "Double a Number Represented as a Linked List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/double-a-number-represented-as-a-linked-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
