import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1691,
  slug: "maximum-height-by-stacking-cuboids",
  title: "Maximum Height by Stacking Cuboids",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-height-by-stacking-cuboids/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
