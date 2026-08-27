import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3091,
  slug: "apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k",
  title: "Apply Operations to Make Sum of Array Greater Than or Equal to k",
  difficulty: "medium",
  url: "https://leetcode.com/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
