import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3009,
  slug: "maximum-number-of-intersections-on-the-chart",
  title: "Maximum Number of Intersections on the Chart",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
