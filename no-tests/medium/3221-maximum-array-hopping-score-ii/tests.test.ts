import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3221,
  slug: "maximum-array-hopping-score-ii",
  title: "Maximum Array Hopping Score II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-array-hopping-score-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
