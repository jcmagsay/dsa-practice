import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1218,
  slug: "longest-arithmetic-subsequence-of-given-difference",
  title: "Longest Arithmetic Subsequence of Given Difference",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
