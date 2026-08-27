import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2274,
  slug: "maximum-consecutive-floors-without-special-floors",
  title: "Maximum Consecutive Floors Without Special Floors",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
