import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 152,
  slug: "maximum-product-subarray",
  title: "Maximum Product Subarray",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-product-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
