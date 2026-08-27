import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1800,
  slug: "maximum-ascending-subarray-sum",
  title: "Maximum Ascending Subarray Sum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-ascending-subarray-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
