import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1589,
  slug: "maximum-sum-obtained-of-any-permutation",
  title: "Maximum Sum Obtained of Any Permutation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
