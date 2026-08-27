import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1403,
  slug: "minimum-subsequence-in-non-increasing-order",
  title: "Minimum Subsequence in Non-Increasing Order",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-subsequence-in-non-increasing-order/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
