import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1493,
  slug: "longest-subarray-of-1s-after-deleting-one-element",
  title: "Longest Subarray of 1's After Deleting One Element",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
