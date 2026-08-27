import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2432,
  slug: "the-employee-that-worked-on-the-longest-task",
  title: "The Employee That Worked on the Longest Task",
  difficulty: "easy",
  url: "https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
