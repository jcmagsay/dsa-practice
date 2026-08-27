import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1438,
  slug: "longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit",
  title:
    "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
