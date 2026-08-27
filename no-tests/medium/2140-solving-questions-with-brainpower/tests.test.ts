import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2140,
  slug: "solving-questions-with-brainpower",
  title: "Solving Questions With Brainpower",
  difficulty: "medium",
  url: "https://leetcode.com/problems/solving-questions-with-brainpower/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
