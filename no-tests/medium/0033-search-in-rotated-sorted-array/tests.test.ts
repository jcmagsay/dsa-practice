import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 33,
  slug: "search-in-rotated-sorted-array",
  title: "Search in Rotated Sorted Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
