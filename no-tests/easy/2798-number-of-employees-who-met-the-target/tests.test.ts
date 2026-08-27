import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2798,
  slug: "number-of-employees-who-met-the-target",
  title: "Number of Employees Who Met the Target",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-employees-who-met-the-target/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
