import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2524,
  slug: "maximum-frequency-score-of-a-subarray",
  title: "Maximum Frequency Score of a Subarray",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
