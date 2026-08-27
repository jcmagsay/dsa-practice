import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 416,
  slug: "partition-equal-subset-sum",
  title: "Partition Equal Subset Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/partition-equal-subset-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
