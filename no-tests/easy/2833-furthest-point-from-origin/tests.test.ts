import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2833,
  slug: "furthest-point-from-origin",
  title: "Furthest Point From Origin",
  difficulty: "easy",
  url: "https://leetcode.com/problems/furthest-point-from-origin/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
