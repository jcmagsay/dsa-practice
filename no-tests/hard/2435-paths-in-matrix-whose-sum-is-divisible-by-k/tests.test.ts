import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2435,
  slug: "paths-in-matrix-whose-sum-is-divisible-by-k",
  title: "Paths in Matrix Whose Sum Is Divisible by K",
  difficulty: "hard",
  url: "https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
