import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1798,
  slug: "maximum-number-of-consecutive-values-you-can-make",
  title: "Maximum Number of Consecutive Values You Can Make",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
