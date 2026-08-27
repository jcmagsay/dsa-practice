import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2850,
  slug: "minimum-moves-to-spread-stones-over-grid",
  title: "Minimum Moves to Spread Stones Over Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
