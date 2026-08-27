import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 847,
  slug: "shortest-path-visiting-all-nodes",
  title: "Shortest Path Visiting All Nodes",
  difficulty: "hard",
  url: "https://leetcode.com/problems/shortest-path-visiting-all-nodes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
