import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 240,
  slug: "search-a-2d-matrix-ii",
  title: "Search a 2D Matrix II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/search-a-2d-matrix-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
