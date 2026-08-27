import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 861,
  slug: "score-after-flipping-matrix",
  title: "Score After Flipping Matrix",
  difficulty: "medium",
  url: "https://leetcode.com/problems/score-after-flipping-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
