import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2907,
  slug: "maximum-profitable-triplets-with-increasing-prices-i",
  title: "Maximum Profitable Triplets With Increasing Prices I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
