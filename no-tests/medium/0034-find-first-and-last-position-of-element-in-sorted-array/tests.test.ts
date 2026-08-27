import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 34,
  slug: "find-first-and-last-position-of-element-in-sorted-array",
  title: "Find First and Last Position of Element in Sorted Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
