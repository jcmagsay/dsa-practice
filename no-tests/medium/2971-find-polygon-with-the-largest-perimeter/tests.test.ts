import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2971,
  slug: "find-polygon-with-the-largest-perimeter",
  title: "Find Polygon With the Largest Perimeter",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
