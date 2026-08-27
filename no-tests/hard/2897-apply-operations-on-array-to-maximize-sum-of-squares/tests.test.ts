import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2897,
  slug: "apply-operations-on-array-to-maximize-sum-of-squares",
  title: "Apply Operations on Array to Maximize Sum of Squares",
  difficulty: "hard",
  url: "https://leetcode.com/problems/apply-operations-on-array-to-maximize-sum-of-squares/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
