import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1761,
  slug: "minimum-degree-of-a-connected-trio-in-a-graph",
  title: "Minimum Degree of a Connected Trio in a Graph",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-degree-of-a-connected-trio-in-a-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
