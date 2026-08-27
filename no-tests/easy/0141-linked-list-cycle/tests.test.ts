import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 141,
  slug: "linked-list-cycle",
  title: "Linked List Cycle",
  difficulty: "easy",
  url: "https://leetcode.com/problems/linked-list-cycle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
