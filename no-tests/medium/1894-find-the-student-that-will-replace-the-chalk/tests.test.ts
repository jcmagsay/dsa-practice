import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1894,
  slug: "find-the-student-that-will-replace-the-chalk",
  title: "Find the Student that Will Replace the Chalk",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
