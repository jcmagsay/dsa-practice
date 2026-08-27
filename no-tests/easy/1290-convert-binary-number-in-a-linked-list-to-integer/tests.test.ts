import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1290,
  slug: "convert-binary-number-in-a-linked-list-to-integer",
  title: "Convert Binary Number in a Linked List to Integer",
  difficulty: "easy",
  url: "https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
