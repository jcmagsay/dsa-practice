import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 974,
  slug: "subarray-sums-divisible-by-k",
  title: "Subarray Sums Divisible by K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/subarray-sums-divisible-by-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
