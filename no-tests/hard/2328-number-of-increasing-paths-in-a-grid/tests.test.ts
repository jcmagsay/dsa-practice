import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2328,
  slug: "number-of-increasing-paths-in-a-grid",
  title: "Number of Increasing Paths in a Grid",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
