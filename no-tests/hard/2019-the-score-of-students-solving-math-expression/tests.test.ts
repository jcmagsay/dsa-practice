import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2019,
  slug: "the-score-of-students-solving-math-expression",
  title: "The Score of Students Solving Math Expression",
  difficulty: "hard",
  url: "https://leetcode.com/problems/the-score-of-students-solving-math-expression/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
