import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2219,
  slug: "maximum-sum-score-of-array",
  title: "Maximum Sum Score of Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-sum-score-of-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
