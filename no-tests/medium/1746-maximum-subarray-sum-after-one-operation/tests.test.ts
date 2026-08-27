import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1746,
  slug: "maximum-subarray-sum-after-one-operation",
  title: "Maximum Subarray Sum After One Operation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-subarray-sum-after-one-operation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
