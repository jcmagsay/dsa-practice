import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3284,
  slug: "sum-of-consecutive-subarrays",
  title: "Sum of Consecutive Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sum-of-consecutive-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
