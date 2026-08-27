import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2510,
  slug: "check-if-there-is-a-path-with-equal-number-of-0s-and-1s",
  title: "Check if There is a Path With Equal Number of 0's And 1's",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
