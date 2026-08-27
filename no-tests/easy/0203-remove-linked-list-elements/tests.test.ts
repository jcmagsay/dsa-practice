import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 203,
  slug: "remove-linked-list-elements",
  title: "Remove Linked List Elements",
  difficulty: "easy",
  url: "https://leetcode.com/problems/remove-linked-list-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
