import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2233,
  slug: "maximum-product-after-k-increments",
  title: "Maximum Product After K Increments",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-product-after-k-increments/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
