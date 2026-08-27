import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2294,
  slug: "partition-array-such-that-maximum-difference-is-k",
  title: "Partition Array Such That Maximum Difference Is K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
