import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1287,
  slug: "element-appearing-more-than-25-in-sorted-array",
  title: "Element Appearing More Than 25% In Sorted Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
