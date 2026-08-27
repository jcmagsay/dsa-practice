import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1186,
  slug: "maximum-subarray-sum-with-one-deletion",
  title: "Maximum Subarray Sum with One Deletion",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
