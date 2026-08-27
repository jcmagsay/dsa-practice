import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3299,
  slug: "sum-of-consecutive-subsequences",
  title: "Sum of Consecutive Subsequences",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sum-of-consecutive-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
