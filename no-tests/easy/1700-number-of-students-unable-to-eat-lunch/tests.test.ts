import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1700,
  slug: "number-of-students-unable-to-eat-lunch",
  title: "Number of Students Unable to Eat Lunch",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
