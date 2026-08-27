import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1498,
  slug: "number-of-subsequences-that-satisfy-the-given-sum-condition",
  title: "Number of Subsequences That Satisfy the Given Sum Condition",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
