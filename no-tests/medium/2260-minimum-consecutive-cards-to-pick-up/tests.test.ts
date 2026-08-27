import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2260,
  slug: "minimum-consecutive-cards-to-pick-up",
  title: "Minimum Consecutive Cards to Pick Up",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
