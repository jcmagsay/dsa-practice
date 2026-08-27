import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 167,
  slug: "two-sum-ii-input-array-is-sorted",
  title: "Two Sum II - Input Array Is Sorted",
  difficulty: "easy",
  url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
