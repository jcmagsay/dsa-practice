import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2204,
  slug: "distance-to-a-cycle-in-undirected-graph",
  title: "Distance to a Cycle in Undirected Graph",
  difficulty: "hard",
  url: "https://leetcode.com/problems/distance-to-a-cycle-in-undirected-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
