import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2218,
  slug: "maximum-value-of-k-coins-from-piles",
  title: "Maximum Value of K Coins From Piles",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
