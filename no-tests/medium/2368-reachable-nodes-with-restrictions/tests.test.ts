import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2368,
  slug: "reachable-nodes-with-restrictions",
  title: "Reachable Nodes With Restrictions",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reachable-nodes-with-restrictions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
