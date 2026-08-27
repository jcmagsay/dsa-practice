import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1749,
  slug: "maximum-absolute-sum-of-any-subarray",
  title: "Maximum Absolute Sum of Any Subarray",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
