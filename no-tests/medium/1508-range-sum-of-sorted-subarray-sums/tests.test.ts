import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1508,
  slug: "range-sum-of-sorted-subarray-sums",
  title: "Range Sum of Sorted Subarray Sums",
  difficulty: "medium",
  url: "https://leetcode.com/problems/range-sum-of-sorted-subarray-sums/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
