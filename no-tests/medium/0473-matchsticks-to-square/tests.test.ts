import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 473,
  slug: "matchsticks-to-square",
  title: "Matchsticks to Square",
  difficulty: "medium",
  url: "https://leetcode.com/problems/matchsticks-to-square/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
