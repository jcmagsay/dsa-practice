import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3073,
  slug: "maximum-increasing-triplet-value",
  title: "Maximum Increasing Triplet Value",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-increasing-triplet-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
