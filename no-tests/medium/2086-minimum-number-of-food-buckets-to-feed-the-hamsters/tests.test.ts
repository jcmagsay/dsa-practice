import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2086,
  slug: "minimum-number-of-food-buckets-to-feed-the-hamsters",
  title: "Minimum Number of Food Buckets to Feed the Hamsters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
