import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1413,
  slug: "minimum-value-to-get-positive-step-by-step-sum",
  title: "Minimum Value to Get Positive Step by Step Sum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
