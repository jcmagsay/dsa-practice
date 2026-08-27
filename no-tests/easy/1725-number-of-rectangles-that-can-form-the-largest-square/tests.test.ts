import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1725,
  slug: "number-of-rectangles-that-can-form-the-largest-square",
  title: "Number Of Rectangles That Can Form The Largest Square",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
