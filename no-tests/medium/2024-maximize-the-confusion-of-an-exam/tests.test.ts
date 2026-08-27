import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2024,
  slug: "maximize-the-confusion-of-an-exam",
  title: "Maximize the Confusion of an Exam",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximize-the-confusion-of-an-exam/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
