import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 903,
  slug: "valid-permutations-for-di-sequence",
  title: "Valid Permutations for DI Sequence",
  difficulty: "hard",
  url: "https://leetcode.com/problems/valid-permutations-for-di-sequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
