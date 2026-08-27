import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2393,
  slug: "count-strictly-increasing-subarrays",
  title: "Count Strictly Increasing Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-strictly-increasing-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
