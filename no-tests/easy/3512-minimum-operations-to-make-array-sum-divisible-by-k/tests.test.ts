import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3512,
  slug: "minimum-operations-to-make-array-sum-divisible-by-k",
  title: "Minimum Operations to Make Array Sum Divisible by K",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-operations-to-make-array-sum-divisible-by-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
