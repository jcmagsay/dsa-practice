import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1466,
  slug: "reorder-routes-to-make-all-paths-lead-to-the-city-zero",
  title: "Reorder Routes to Make All Paths Lead to the City Zero",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
