import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1732,
  slug: "find-the-highest-altitude",
  title: "Find the Highest Altitude",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-highest-altitude/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
