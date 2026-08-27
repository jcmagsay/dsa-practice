import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1040,
  slug: "moving-stones-until-consecutive-ii",
  title: "Moving Stones Until Consecutive II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/moving-stones-until-consecutive-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
