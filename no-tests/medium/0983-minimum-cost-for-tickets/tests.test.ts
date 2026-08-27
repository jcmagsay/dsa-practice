import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 983,
  slug: "minimum-cost-for-tickets",
  title: "Minimum Cost For Tickets",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-cost-for-tickets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
