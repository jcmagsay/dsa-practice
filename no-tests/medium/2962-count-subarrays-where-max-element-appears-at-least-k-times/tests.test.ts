import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2962,
  slug: "count-subarrays-where-max-element-appears-at-least-k-times",
  title: "Count Subarrays Where Max Element Appears at Least K Times",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
