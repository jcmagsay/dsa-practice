import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2492,
  slug: "minimum-score-of-a-path-between-two-cities",
  title: "Minimum Score of a Path Between Two Cities",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
