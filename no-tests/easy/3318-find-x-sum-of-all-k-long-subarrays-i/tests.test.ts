import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3318,
  slug: "find-x-sum-of-all-k-long-subarrays-i",
  title: "Find X-Sum of All K-Long Subarrays I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
