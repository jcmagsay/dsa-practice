import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2520,
  slug: "count-the-digits-that-divide-a-number",
  title: "Count the Digits That Divide a Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-the-digits-that-divide-a-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
