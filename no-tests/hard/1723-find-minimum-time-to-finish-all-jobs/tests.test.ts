import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1723,
  slug: "find-minimum-time-to-finish-all-jobs",
  title: "Find Minimum Time to Finish All Jobs",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
