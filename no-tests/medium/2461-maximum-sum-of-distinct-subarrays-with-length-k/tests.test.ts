import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2461,
  slug: "maximum-sum-of-distinct-subarrays-with-length-k",
  title: "Maximum Sum of Distinct Subarrays With Length K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
