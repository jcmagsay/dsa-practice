import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 378,
  slug: "kth-smallest-element-in-a-sorted-matrix",
  title: "Kth Smallest Element in a Sorted Matrix",
  difficulty: "medium",
  url: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
