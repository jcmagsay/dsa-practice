import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3065,
  slug: "minimum-operations-to-exceed-threshold-value-i",
  title: "Minimum Operations to Exceed Threshold Value I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
