import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 802,
  slug: "find-eventual-safe-states",
  title: "Find Eventual Safe States",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-eventual-safe-states/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
