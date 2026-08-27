import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 325,
  slug: "maximum-size-subarray-sum-equals-k",
  title: "Maximum Size Subarray Sum Equals k",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
