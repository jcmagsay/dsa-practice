import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1027,
  slug: "longest-arithmetic-subsequence",
  title: "Longest Arithmetic Subsequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-arithmetic-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
