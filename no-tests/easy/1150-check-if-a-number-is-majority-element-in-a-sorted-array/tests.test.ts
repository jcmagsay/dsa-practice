import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1150,
  slug: "check-if-a-number-is-majority-element-in-a-sorted-array",
  title: "Check If a Number Is Majority Element in a Sorted Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
