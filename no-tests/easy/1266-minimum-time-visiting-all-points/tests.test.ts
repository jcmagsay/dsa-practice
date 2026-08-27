import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1266,
  slug: "minimum-time-visiting-all-points",
  title: "Minimum Time Visiting All Points",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-time-visiting-all-points/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
