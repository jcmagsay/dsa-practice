import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 873,
  slug: "length-of-longest-fibonacci-subsequence",
  title: "Length of Longest Fibonacci Subsequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
