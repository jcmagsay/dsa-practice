import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2360,
  slug: "longest-cycle-in-a-graph",
  title: "Longest Cycle in a Graph",
  difficulty: "hard",
  url: "https://leetcode.com/problems/longest-cycle-in-a-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
