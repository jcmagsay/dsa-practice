import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2958,
  slug: "length-of-longest-subarray-with-at-most-k-frequency",
  title: "Length of Longest Subarray With at Most K Frequency",
  difficulty: "medium",
  url: "https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
