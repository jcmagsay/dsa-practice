import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3066,
  slug: "minimum-operations-to-exceed-threshold-value-ii",
  title: "Minimum Operations to Exceed Threshold Value II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
