import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 713,
  slug: "subarray-product-less-than-k",
  title: "Subarray Product Less Than K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/subarray-product-less-than-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
