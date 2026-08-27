import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3432,
  slug: "count-partitions-with-even-sum-difference",
  title: "Count Partitions with Even Sum Difference",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-partitions-with-even-sum-difference/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
