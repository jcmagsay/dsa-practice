import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2863,
  slug: "maximum-length-of-semi-decreasing-subarrays",
  title: "Maximum Length of Semi-Decreasing Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-length-of-semi-decreasing-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
