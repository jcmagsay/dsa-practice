import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1013,
  slug: "partition-array-into-three-parts-with-equal-sum",
  title: "Partition Array Into Three Parts With Equal Sum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/partition-array-into-three-parts-with-equal-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
