import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1848,
  slug: "minimum-distance-to-the-target-element",
  title: "Minimum Distance to the Target Element",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-distance-to-the-target-element/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
