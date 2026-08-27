import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2799,
  slug: "count-complete-subarrays-in-an-array",
  title: "Count Complete Subarrays in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-complete-subarrays-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
