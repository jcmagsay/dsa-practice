import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1167,
  slug: "minimum-cost-to-connect-sticks",
  title: "Minimum Cost to Connect Sticks",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-cost-to-connect-sticks/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
