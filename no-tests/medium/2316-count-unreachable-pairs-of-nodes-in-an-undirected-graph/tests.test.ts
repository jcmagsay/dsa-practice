import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2316,
  slug: "count-unreachable-pairs-of-nodes-in-an-undirected-graph",
  title: "Count Unreachable Pairs of Nodes in an Undirected Graph",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
