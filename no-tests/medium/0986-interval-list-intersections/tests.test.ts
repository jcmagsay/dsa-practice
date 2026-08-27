import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 986,
  slug: "interval-list-intersections",
  title: "Interval List Intersections",
  difficulty: "medium",
  url: "https://leetcode.com/problems/interval-list-intersections/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
