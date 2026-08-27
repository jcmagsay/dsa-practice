import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2529,
  slug: "maximum-count-of-positive-integer-and-negative-integer",
  title: "Maximum Count of Positive Integer and Negative Integer",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
