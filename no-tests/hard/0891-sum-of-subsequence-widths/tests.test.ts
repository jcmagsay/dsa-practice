import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 891,
  slug: "sum-of-subsequence-widths",
  title: "Sum of Subsequence Widths",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sum-of-subsequence-widths/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
