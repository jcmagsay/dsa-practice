import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1293,
  slug: "shortest-path-in-a-grid-with-obstacles-elimination",
  title: "Shortest Path in a Grid with Obstacles Elimination",
  difficulty: "hard",
  url: "https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
