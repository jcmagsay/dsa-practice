import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1914,
  slug: "cyclically-rotating-a-grid",
  title: "Cyclically Rotating a Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/cyclically-rotating-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
