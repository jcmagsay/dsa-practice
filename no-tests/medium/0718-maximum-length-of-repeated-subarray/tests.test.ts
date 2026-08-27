import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 718,
  slug: "maximum-length-of-repeated-subarray",
  title: "Maximum Length of Repeated Subarray",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-length-of-repeated-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
