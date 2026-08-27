import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2160,
  slug: "minimum-sum-of-four-digit-number-after-splitting-digits",
  title: "Minimum Sum of Four Digit Number After Splitting Digits",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
