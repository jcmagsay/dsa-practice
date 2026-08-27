import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2848,
  slug: "points-that-intersect-with-cars",
  title: "Points That Intersect With Cars",
  difficulty: "easy",
  url: "https://leetcode.com/problems/points-that-intersect-with-cars/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
