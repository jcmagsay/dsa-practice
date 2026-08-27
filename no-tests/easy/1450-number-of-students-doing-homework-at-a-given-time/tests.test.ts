import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1450,
  slug: "number-of-students-doing-homework-at-a-given-time",
  title: "Number of Students Doing Homework at a Given Time",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
