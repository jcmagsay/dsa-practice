import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1085,
  slug: "sum-of-digits-in-the-minimum-number",
  title: "Sum of Digits in the Minimum Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-digits-in-the-minimum-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
