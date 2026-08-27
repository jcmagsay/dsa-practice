import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2161,
  slug: "partition-array-according-to-given-pivot",
  title: "Partition Array According to Given Pivot",
  difficulty: "medium",
  url: "https://leetcode.com/problems/partition-array-according-to-given-pivot/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
