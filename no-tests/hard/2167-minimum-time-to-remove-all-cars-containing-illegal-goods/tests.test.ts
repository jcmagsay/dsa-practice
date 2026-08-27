import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2167,
  slug: "minimum-time-to-remove-all-cars-containing-illegal-goods",
  title: "Minimum Time to Remove All Cars Containing Illegal Goods",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
