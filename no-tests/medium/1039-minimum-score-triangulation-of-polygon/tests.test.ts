import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1039,
  slug: "minimum-score-triangulation-of-polygon",
  title: "Minimum Score Triangulation of Polygon",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-score-triangulation-of-polygon/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
