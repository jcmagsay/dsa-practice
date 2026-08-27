import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2444,
  slug: "count-subarrays-with-fixed-bounds",
  title: "Count Subarrays With Fixed Bounds",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-subarrays-with-fixed-bounds/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
