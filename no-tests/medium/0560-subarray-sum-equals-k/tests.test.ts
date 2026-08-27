import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 560,
  slug: "subarray-sum-equals-k",
  title: "Subarray Sum Equals K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/subarray-sum-equals-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
