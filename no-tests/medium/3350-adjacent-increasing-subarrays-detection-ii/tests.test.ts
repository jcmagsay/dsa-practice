import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3350,
  slug: "adjacent-increasing-subarrays-detection-ii",
  title: "Adjacent Increasing Subarrays Detection II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
