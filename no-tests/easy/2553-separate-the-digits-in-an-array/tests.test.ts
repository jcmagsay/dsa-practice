import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2553,
  slug: "separate-the-digits-in-an-array",
  title: "Separate the Digits in an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/separate-the-digits-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
