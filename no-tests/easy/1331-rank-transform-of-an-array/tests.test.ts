import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1331,
  slug: "rank-transform-of-an-array",
  title: "Rank Transform of an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/rank-transform-of-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
