import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2057,
  slug: "smallest-index-with-equal-value",
  title: "Smallest Index With Equal Value",
  difficulty: "easy",
  url: "https://leetcode.com/problems/smallest-index-with-equal-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
