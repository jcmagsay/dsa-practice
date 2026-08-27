import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1793,
  slug: "maximum-score-of-a-good-subarray",
  title: "Maximum Score of a Good Subarray",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-score-of-a-good-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
