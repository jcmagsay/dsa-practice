import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3578,
  slug: "count-partitions-with-max-min-difference-at-most-k",
  title: "Count Partitions With Max-Min Difference at Most K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
