import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3359,
  slug: "find-sorted-submatrices-with-maximum-element-at-most-k",
  title: "Find Sorted Submatrices With Maximum Element at Most K",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
