import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2594,
  slug: "minimum-time-to-repair-cars",
  title: "Minimum Time to Repair Cars",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-time-to-repair-cars/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
