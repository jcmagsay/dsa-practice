import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 74,
  slug: "search-a-2d-matrix",
  title: "Search a 2D Matrix",
  difficulty: "medium",
  url: "https://leetcode.com/problems/search-a-2d-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
