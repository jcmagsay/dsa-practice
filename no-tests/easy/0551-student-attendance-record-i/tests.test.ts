import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 551,
  slug: "student-attendance-record-i",
  title: "Student Attendance Record I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/student-attendance-record-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
