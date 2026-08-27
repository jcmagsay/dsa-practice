import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1695,
  slug: "maximum-erasure-value",
  title: "Maximum Erasure Value",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-erasure-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
