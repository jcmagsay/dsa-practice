import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2639,
  slug: "find-the-width-of-columns-of-a-grid",
  title: "Find the Width of Columns of a Grid",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
