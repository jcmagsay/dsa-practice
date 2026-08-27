import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 643,
  slug: "maximum-average-subarray-i",
  title: "Maximum Average Subarray I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-average-subarray-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
