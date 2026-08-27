import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3205,
  slug: "maximum-array-hopping-score-i",
  title: "Maximum Array Hopping Score I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-array-hopping-score-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
