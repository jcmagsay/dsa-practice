import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 19,
  slug: "remove-nth-node-from-end-of-list",
  title: "Remove Nth Node From End of List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
