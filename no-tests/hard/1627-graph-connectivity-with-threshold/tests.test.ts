import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1627,
  slug: "graph-connectivity-with-threshold",
  title: "Graph Connectivity With Threshold",
  difficulty: "hard",
  url: "https://leetcode.com/problems/graph-connectivity-with-threshold/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
