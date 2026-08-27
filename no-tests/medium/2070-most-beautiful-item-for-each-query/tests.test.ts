import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2070,
  slug: "most-beautiful-item-for-each-query",
  title: "Most Beautiful Item for Each Query",
  difficulty: "medium",
  url: "https://leetcode.com/problems/most-beautiful-item-for-each-query/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
