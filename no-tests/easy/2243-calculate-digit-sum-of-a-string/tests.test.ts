import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2243,
  slug: "calculate-digit-sum-of-a-string",
  title: "Calculate Digit Sum of a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/calculate-digit-sum-of-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
