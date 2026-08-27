import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3294,
  slug: "convert-doubly-linked-list-to-array-ii",
  title: "Convert Doubly Linked List to Array II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/convert-doubly-linked-list-to-array-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
