import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1288,
  slug: "remove-covered-intervals",
  title: "Remove Covered Intervals",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-covered-intervals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
