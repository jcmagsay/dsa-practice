import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2155,
  slug: "all-divisions-with-the-highest-score-of-a-binary-array",
  title: "All Divisions With the Highest Score of a Binary Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
