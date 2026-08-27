import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 452,
  slug: "minimum-number-of-arrows-to-burst-balloons",
  title: "Minimum Number of Arrows to Burst Balloons",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
