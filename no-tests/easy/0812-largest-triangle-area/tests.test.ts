import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 812,
  slug: "largest-triangle-area",
  title: "Largest Triangle Area",
  difficulty: "easy",
  url: "https://leetcode.com/problems/largest-triangle-area/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
