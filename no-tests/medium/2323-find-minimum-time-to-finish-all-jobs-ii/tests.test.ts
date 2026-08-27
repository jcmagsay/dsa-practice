import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2323,
  slug: "find-minimum-time-to-finish-all-jobs-ii",
  title: "Find Minimum Time to Finish All Jobs II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
