import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1442,
  slug: "count-triplets-that-can-form-two-arrays-of-equal-xor",
  title: "Count Triplets That Can Form Two Arrays of Equal XOR",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
