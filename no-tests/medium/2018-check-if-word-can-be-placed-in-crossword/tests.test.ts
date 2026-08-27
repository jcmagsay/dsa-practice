import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2018,
  slug: "check-if-word-can-be-placed-in-crossword",
  title: "Check if Word Can Be Placed In Crossword",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
