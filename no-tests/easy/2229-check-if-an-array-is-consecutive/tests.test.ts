import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2229,
  slug: "check-if-an-array-is-consecutive",
  title: "Check if an Array Is Consecutive",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-an-array-is-consecutive/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
