import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1335,
  slug: "minimum-difficulty-of-a-job-schedule",
  title: "Minimum Difficulty of a Job Schedule",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
