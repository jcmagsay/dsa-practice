import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1983,
  slug: "widest-pair-of-indices-with-equal-range-sum",
  title: "Widest Pair of Indices With Equal Range Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
