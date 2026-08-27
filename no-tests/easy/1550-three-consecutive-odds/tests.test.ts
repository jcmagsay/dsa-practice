import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1550,
  slug: "three-consecutive-odds",
  title: "Three Consecutive Odds",
  difficulty: "easy",
  url: "https://leetcode.com/problems/three-consecutive-odds/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
