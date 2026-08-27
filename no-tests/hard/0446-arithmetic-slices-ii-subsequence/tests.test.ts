import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 446,
  slug: "arithmetic-slices-ii-subsequence",
  title: "Arithmetic Slices II - Subsequence",
  difficulty: "hard",
  url: "https://leetcode.com/problems/arithmetic-slices-ii-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
