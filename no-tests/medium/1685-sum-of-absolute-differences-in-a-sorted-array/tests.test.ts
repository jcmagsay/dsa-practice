import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1685,
  slug: "sum-of-absolute-differences-in-a-sorted-array",
  title: "Sum of Absolute Differences in a Sorted Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
