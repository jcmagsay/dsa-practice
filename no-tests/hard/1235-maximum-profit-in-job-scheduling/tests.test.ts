import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1235,
  slug: "maximum-profit-in-job-scheduling",
  title: "Maximum Profit in Job Scheduling",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-profit-in-job-scheduling/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
