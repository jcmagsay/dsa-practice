import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2009,
  slug: "minimum-number-of-operations-to-make-array-continuous",
  title: "Minimum Number of Operations to Make Array Continuous",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
