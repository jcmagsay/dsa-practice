import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 785,
  slug: "is-graph-bipartite",
  title: "Is Graph Bipartite?",
  difficulty: "medium",
  url: "https://leetcode.com/problems/is-graph-bipartite/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
