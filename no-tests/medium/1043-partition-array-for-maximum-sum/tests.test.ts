import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1043,
  slug: "partition-array-for-maximum-sum",
  title: "Partition Array for Maximum Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/partition-array-for-maximum-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
