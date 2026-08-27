import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1909,
  slug: "remove-one-element-to-make-the-array-strictly-increasing",
  title: "Remove One Element to Make the Array Strictly Increasing",
  difficulty: "easy",
  url: "https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
