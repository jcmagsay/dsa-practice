import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2825,
  slug: "make-string-a-subsequence-using-cyclic-increments",
  title: "Make String a Subsequence Using Cyclic Increments",
  difficulty: "medium",
  url: "https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
