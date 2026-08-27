import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 154,
  slug: "find-minimum-in-rotated-sorted-array-ii",
  title: "Find Minimum in Rotated Sorted Array II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
