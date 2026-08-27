import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1574,
  slug: "shortest-subarray-to-be-removed-to-make-array-sorted",
  title: "Shortest Subarray to be Removed to Make Array Sorted",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
