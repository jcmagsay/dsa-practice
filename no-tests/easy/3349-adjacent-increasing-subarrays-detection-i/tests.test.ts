import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3349,
  slug: "adjacent-increasing-subarrays-detection-i",
  title: "Adjacent Increasing Subarrays Detection I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/adjacent-increasing-subarrays-detection-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
