import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2087,
  slug: "minimum-cost-homecoming-of-a-robot-in-a-grid",
  title: "Minimum Cost Homecoming of a Robot in a Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-cost-homecoming-of-a-robot-in-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
