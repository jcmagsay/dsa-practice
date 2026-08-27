import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1794,
  slug: "count-pairs-of-equal-substrings-with-minimum-difference",
  title: "Count Pairs of Equal Substrings With Minimum Difference",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
