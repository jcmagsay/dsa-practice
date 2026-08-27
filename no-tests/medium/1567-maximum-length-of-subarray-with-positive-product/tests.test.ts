import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1567,
  slug: "maximum-length-of-subarray-with-positive-product",
  title: "Maximum Length of Subarray With Positive Product",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
