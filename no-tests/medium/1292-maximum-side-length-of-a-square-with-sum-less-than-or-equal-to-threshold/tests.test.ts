import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1292,
  slug: "maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold",
  title:
    "Maximum Side Length of a Square with Sum Less than or Equal to Threshold",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
