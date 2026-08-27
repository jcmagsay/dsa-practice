import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3108,
  slug: "minimum-cost-walk-in-weighted-graph",
  title: "Minimum Cost Walk in Weighted Graph",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-cost-walk-in-weighted-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
