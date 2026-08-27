import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1810,
  slug: "minimum-path-cost-in-a-hidden-grid",
  title: "Minimum Path Cost in a Hidden Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
