import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 689,
  slug: "maximum-sum-of-3-non-overlapping-subarrays",
  title: "Maximum Sum of 3 Non-Overlapping Subarrays",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-sum-of-3-non-overlapping-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
