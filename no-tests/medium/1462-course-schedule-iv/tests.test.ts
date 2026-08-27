import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1462,
  slug: "course-schedule-iv",
  title: "Course Schedule IV",
  difficulty: "medium",
  url: "https://leetcode.com/problems/course-schedule-iv/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
