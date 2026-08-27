import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2192,
  slug: "all-ancestors-of-a-node-in-a-directed-acyclic-graph",
  title: "All Ancestors of a Node in a Directed Acyclic Graph",
  difficulty: "medium",
  url: "https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
