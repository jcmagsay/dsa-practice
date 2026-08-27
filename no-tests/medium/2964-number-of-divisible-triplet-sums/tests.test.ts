import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2964,
  slug: "number-of-divisible-triplet-sums",
  title: "Number of Divisible Triplet Sums",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-divisible-triplet-sums/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
