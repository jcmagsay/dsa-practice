import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 727,
  slug: "minimum-window-subsequence",
  title: "Minimum Window Subsequence",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-window-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
