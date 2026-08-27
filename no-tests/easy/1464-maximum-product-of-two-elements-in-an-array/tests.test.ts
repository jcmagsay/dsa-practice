import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1464,
  slug: "maximum-product-of-two-elements-in-an-array",
  title: "Maximum Product of Two Elements in an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
