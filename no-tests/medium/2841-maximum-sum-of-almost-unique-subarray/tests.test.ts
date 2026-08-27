import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2841,
  slug: "maximum-sum-of-almost-unique-subarray",
  title: "Maximum Sum of Almost Unique Subarray",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
