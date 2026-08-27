import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1828,
  slug: "queries-on-number-of-points-inside-a-circle",
  title: "Queries on Number of Points Inside a Circle",
  difficulty: "medium",
  url: "https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
