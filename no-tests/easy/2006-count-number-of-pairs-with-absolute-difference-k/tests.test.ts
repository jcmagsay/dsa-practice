import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2006,
  slug: "count-number-of-pairs-with-absolute-difference-k",
  title: "Count Number of Pairs With Absolute Difference K",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
