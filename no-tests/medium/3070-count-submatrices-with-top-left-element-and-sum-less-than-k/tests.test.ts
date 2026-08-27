import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3070,
  slug: "count-submatrices-with-top-left-element-and-sum-less-than-k",
  title: "Count Submatrices with Top-Left Element and Sum Less Than k",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
