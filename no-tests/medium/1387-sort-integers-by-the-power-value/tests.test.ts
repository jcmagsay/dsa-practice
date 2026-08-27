import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1387,
  slug: "sort-integers-by-the-power-value",
  title: "Sort Integers by The Power Value",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sort-integers-by-the-power-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
