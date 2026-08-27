import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2651,
  slug: "calculate-delayed-arrival-time",
  title: "Calculate Delayed Arrival Time",
  difficulty: "easy",
  url: "https://leetcode.com/problems/calculate-delayed-arrival-time/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
