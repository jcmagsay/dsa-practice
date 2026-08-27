import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1557,
  slug: "minimum-number-of-vertices-to-reach-all-nodes",
  title: "Minimum Number of Vertices to Reach All Nodes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
