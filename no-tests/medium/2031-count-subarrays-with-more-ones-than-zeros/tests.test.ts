import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2031,
  slug: "count-subarrays-with-more-ones-than-zeros",
  title: "Count Subarrays With More Ones Than Zeros",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-subarrays-with-more-ones-than-zeros/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
