import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 907,
  slug: "sum-of-subarray-minimums",
  title: "Sum of Subarray Minimums",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sum-of-subarray-minimums/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
