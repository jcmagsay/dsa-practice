import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1031,
  slug: "maximum-sum-of-two-non-overlapping-subarrays",
  title: "Maximum Sum of Two Non-Overlapping Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
