import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2035,
  slug: "partition-array-into-two-arrays-to-minimize-sum-difference",
  title: "Partition Array Into Two Arrays to Minimize Sum Difference",
  difficulty: "hard",
  url: "https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
