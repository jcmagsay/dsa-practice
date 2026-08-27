import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 540,
  slug: "single-element-in-a-sorted-array",
  title: "Single Element in a Sorted Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/single-element-in-a-sorted-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
