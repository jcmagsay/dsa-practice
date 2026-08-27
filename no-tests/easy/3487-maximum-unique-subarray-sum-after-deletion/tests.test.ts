import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3487,
  slug: "maximum-unique-subarray-sum-after-deletion",
  title: "Maximum Unique Subarray Sum After Deletion",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
