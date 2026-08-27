import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2921,
  slug: "maximum-profitable-triplets-with-increasing-prices-ii",
  title: "Maximum Profitable Triplets With Increasing Prices II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
