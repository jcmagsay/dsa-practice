import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2187,
  slug: "minimum-time-to-complete-trips",
  title: "Minimum Time to Complete Trips",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-time-to-complete-trips/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
