import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3263,
  slug: "convert-doubly-linked-list-to-array-i",
  title: "Convert Doubly Linked List to Array I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/convert-doubly-linked-list-to-array-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
