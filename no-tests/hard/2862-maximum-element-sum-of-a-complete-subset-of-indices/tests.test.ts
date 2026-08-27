import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2862,
  slug: "maximum-element-sum-of-a-complete-subset-of-indices",
  title: "Maximum Element-Sum of a Complete Subset of Indices",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
