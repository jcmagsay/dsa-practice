import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 552,
  slug: "student-attendance-record-ii",
  title: "Student Attendance Record II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/student-attendance-record-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
