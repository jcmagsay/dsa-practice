import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2918,
  slug: "minimum-equal-sum-of-two-arrays-after-replacing-zeros",
  title: "Minimum Equal Sum of Two Arrays After Replacing Zeros",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
