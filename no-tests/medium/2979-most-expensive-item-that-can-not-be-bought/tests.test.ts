import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2979,
  slug: "most-expensive-item-that-can-not-be-bought",
  title: "Most Expensive Item That Can Not Be Bought",
  difficulty: "medium",
  url: "https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
