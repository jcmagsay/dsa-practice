import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2505,
  slug: "bitwise-or-of-all-subsequence-sums",
  title: "Bitwise OR of All Subsequence Sums",
  difficulty: "medium",
  url: "https://leetcode.com/problems/bitwise-or-of-all-subsequence-sums/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
