import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2789,
  slug: "largest-element-in-an-array-after-merge-operations",
  title: "Largest Element in an Array after Merge Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
