import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 657,
  slug: "robot-return-to-origin",
  title: "Robot Return to Origin",
  difficulty: "easy",
  url: "https://leetcode.com/problems/robot-return-to-origin/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
