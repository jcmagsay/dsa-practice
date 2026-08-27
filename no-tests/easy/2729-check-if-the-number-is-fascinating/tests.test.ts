import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2729,
  slug: "check-if-the-number-is-fascinating",
  title: "Check if The Number is Fascinating",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-the-number-is-fascinating/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
