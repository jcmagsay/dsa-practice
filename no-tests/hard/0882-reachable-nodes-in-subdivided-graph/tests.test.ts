import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 882,
  slug: "reachable-nodes-in-subdivided-graph",
  title: "Reachable Nodes In Subdivided Graph",
  difficulty: "hard",
  url: "https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
