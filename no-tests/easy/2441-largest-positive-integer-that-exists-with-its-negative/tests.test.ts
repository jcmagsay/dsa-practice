import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2441,
  slug: "largest-positive-integer-that-exists-with-its-negative",
  title: "Largest Positive Integer That Exists With Its Negative",
  difficulty: "easy",
  url: "https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
