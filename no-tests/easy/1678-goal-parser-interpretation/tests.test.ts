import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1678,
  slug: "goal-parser-interpretation",
  title: "Goal Parser Interpretation",
  difficulty: "easy",
  url: "https://leetcode.com/problems/goal-parser-interpretation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
