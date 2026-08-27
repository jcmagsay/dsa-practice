import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2903,
  slug: "find-indices-with-index-and-value-difference-i",
  title: "Find Indices With Index and Value Difference I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-indices-with-index-and-value-difference-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
