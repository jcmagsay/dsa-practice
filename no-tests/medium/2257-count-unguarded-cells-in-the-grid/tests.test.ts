import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2257,
  slug: "count-unguarded-cells-in-the-grid",
  title: "Count Unguarded Cells in the Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-unguarded-cells-in-the-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
