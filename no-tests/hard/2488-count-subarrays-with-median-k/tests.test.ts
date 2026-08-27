import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2488,
  slug: "count-subarrays-with-median-k",
  title: "Count Subarrays With Median K",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-subarrays-with-median-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
