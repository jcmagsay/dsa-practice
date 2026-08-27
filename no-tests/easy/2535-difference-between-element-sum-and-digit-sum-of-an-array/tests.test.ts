import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2535,
  slug: "difference-between-element-sum-and-digit-sum-of-an-array",
  title: "Difference Between Element Sum and Digit Sum of an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/difference-between-element-sum-and-digit-sum-of-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
