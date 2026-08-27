import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1060,
  slug: "missing-element-in-sorted-array",
  title: "Missing Element in Sorted Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/missing-element-in-sorted-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
