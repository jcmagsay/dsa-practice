import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1774,
  slug: "closest-dessert-cost",
  title: "Closest Dessert Cost",
  difficulty: "medium",
  url: "https://leetcode.com/problems/closest-dessert-cost/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
