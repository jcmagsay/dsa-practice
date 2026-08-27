import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2684,
  slug: "maximum-number-of-moves-in-a-grid",
  title: "Maximum Number of Moves in a Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
