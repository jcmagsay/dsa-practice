import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2503,
  slug: "maximum-number-of-points-from-grid-queries",
  title: "Maximum Number of Points From Grid Queries",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-points-from-grid-queries/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
