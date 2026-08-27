import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3231,
  slug: "minimum-number-of-increasing-subsequence-to-be-removed",
  title: "Minimum Number of Increasing Subsequence to Be Removed",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-increasing-subsequence-to-be-removed/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
