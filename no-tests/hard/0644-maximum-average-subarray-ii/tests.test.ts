import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 644,
  slug: "maximum-average-subarray-ii",
  title: "Maximum Average Subarray II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-average-subarray-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
