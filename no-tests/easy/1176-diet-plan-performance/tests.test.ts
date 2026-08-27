import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1176,
  slug: "diet-plan-performance",
  title: "Diet Plan Performance",
  difficulty: "easy",
  url: "https://leetcode.com/problems/diet-plan-performance/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
