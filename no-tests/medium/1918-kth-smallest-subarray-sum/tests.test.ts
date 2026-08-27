import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1918,
  slug: "kth-smallest-subarray-sum",
  title: "Kth Smallest Subarray Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/kth-smallest-subarray-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
