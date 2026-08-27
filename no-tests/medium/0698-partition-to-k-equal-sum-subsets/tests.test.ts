import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 698,
  slug: "partition-to-k-equal-sum-subsets",
  title: "Partition to K Equal Sum Subsets",
  difficulty: "medium",
  url: "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
