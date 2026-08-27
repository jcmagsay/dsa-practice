import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1370,
  slug: "increasing-decreasing-string",
  title: "Increasing Decreasing String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/increasing-decreasing-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
