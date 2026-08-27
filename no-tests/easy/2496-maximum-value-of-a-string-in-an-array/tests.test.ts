import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2496,
  slug: "maximum-value-of-a-string-in-an-array",
  title: "Maximum Value of a String in an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
