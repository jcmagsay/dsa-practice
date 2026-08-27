import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1937,
  slug: "maximum-number-of-points-with-cost",
  title: "Maximum Number of Points with Cost",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-points-with-cost/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
