import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2477,
  slug: "minimum-fuel-cost-to-report-to-the-capital",
  title: "Minimum Fuel Cost to Report to the Capital",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-fuel-cost-to-report-to-the-capital/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
