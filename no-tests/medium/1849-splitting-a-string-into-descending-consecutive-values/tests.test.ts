import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1849,
  slug: "splitting-a-string-into-descending-consecutive-values",
  title: "Splitting a String Into Descending Consecutive Values",
  difficulty: "medium",
  url: "https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
