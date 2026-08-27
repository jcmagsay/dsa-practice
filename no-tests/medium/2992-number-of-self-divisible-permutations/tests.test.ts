import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2992,
  slug: "number-of-self-divisible-permutations",
  title: "Number of Self-Divisible Permutations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-self-divisible-permutations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
