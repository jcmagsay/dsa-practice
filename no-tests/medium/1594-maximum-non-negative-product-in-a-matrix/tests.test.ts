import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1594,
  slug: "maximum-non-negative-product-in-a-matrix",
  title: "Maximum Non Negative Product in a Matrix",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
