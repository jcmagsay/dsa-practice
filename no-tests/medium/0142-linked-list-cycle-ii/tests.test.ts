import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 142,
  slug: "linked-list-cycle-ii",
  title: "Linked List Cycle II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/linked-list-cycle-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
