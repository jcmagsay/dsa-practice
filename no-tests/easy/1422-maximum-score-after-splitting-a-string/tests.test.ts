import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1422,
  slug: "maximum-score-after-splitting-a-string",
  title: "Maximum Score After Splitting a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-score-after-splitting-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
