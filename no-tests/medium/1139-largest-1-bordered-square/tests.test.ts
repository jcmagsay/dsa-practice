import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1139,
  slug: "largest-1-bordered-square",
  title: "Largest 1-Bordered Square",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-1-bordered-square/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
