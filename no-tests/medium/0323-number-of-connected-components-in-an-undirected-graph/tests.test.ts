import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 323,
  slug: "number-of-connected-components-in-an-undirected-graph",
  title: "Number of Connected Components in an Undirected Graph",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
