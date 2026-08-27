import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1497,
  slug: "check-if-array-pairs-are-divisible-by-k",
  title: "Check If Array Pairs Are Divisible by k",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
