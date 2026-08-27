import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1775,
  slug: "equal-sum-arrays-with-minimum-number-of-operations",
  title: "Equal Sum Arrays With Minimum Number of Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/equal-sum-arrays-with-minimum-number-of-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
