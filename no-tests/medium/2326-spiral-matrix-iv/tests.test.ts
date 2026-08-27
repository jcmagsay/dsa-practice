import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2326,
  slug: "spiral-matrix-iv",
  title: "Spiral Matrix IV",
  difficulty: "medium",
  url: "https://leetcode.com/problems/spiral-matrix-iv/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
