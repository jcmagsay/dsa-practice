import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2894,
  slug: "divisible-and-non-divisible-sums-difference",
  title: "Divisible and Non-divisible Sums Difference",
  difficulty: "easy",
  url: "https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
