import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 915,
  slug: "partition-array-into-disjoint-intervals",
  title: "Partition Array into Disjoint Intervals",
  difficulty: "medium",
  url: "https://leetcode.com/problems/partition-array-into-disjoint-intervals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
