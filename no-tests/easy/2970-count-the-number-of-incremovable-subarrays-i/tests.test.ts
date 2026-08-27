import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2970,
  slug: "count-the-number-of-incremovable-subarrays-i",
  title: "Count the Number of Incremovable Subarrays I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
