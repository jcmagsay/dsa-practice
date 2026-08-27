import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2333,
  slug: "minimum-sum-of-squared-difference",
  title: "Minimum Sum of Squared Difference",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-sum-of-squared-difference/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
