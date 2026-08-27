import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2357,
  slug: "make-array-zero-by-subtracting-equal-amounts",
  title: "Make Array Zero by Subtracting Equal Amounts",
  difficulty: "easy",
  url: "https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
