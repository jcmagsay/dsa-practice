import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2829,
  slug: "determine-the-minimum-sum-of-a-k-avoiding-array",
  title: "Determine the Minimum Sum of a k-avoiding Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/determine-the-minimum-sum-of-a-k-avoiding-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
