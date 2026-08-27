import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 849,
  slug: "maximize-distance-to-closest-person",
  title: "Maximize Distance to Closest Person",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximize-distance-to-closest-person/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
