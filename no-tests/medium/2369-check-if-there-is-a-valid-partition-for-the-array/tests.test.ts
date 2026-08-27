import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2369,
  slug: "check-if-there-is-a-valid-partition-for-the-array",
  title: "Check if There is a Valid Partition For The Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
