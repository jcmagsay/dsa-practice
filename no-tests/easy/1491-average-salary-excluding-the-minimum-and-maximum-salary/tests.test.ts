import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1491,
  slug: "average-salary-excluding-the-minimum-and-maximum-salary",
  title: "Average Salary Excluding the Minimum and Maximum Salary",
  difficulty: "easy",
  url: "https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
