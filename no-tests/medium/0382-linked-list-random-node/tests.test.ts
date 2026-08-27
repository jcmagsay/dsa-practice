import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 382,
  slug: "linked-list-random-node",
  title: "Linked List Random Node",
  difficulty: "medium",
  url: "https://leetcode.com/problems/linked-list-random-node/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
