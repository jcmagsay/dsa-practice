import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2462,
  slug: "total-cost-to-hire-k-workers",
  title: "Total Cost to Hire K Workers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/total-cost-to-hire-k-workers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
