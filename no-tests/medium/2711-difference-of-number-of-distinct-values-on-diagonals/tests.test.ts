import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2711,
  slug: "difference-of-number-of-distinct-values-on-diagonals",
  title: "Difference of Number of Distinct Values on Diagonals",
  difficulty: "medium",
  url: "https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
