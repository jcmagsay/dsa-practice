import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1342,
  slug: "number-of-steps-to-reduce-a-number-to-zero",
  title: "Number of Steps to Reduce a Number to Zero",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
