import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1029,
  slug: "two-city-scheduling",
  title: "Two City Scheduling",
  difficulty: "medium",
  url: "https://leetcode.com/problems/two-city-scheduling/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
