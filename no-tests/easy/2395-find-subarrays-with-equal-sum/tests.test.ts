import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2395,
  slug: "find-subarrays-with-equal-sum",
  title: "Find Subarrays With Equal Sum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-subarrays-with-equal-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
