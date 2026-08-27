import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1033,
  slug: "moving-stones-until-consecutive",
  title: "Moving Stones Until Consecutive",
  difficulty: "medium",
  url: "https://leetcode.com/problems/moving-stones-until-consecutive/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
