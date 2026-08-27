import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1439,
  slug: "find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows",
  title: "Find the Kth Smallest Sum of a Matrix With Sorted Rows",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
