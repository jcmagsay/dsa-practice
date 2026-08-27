import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2162,
  slug: "minimum-cost-to-set-cooking-time",
  title: "Minimum Cost to Set Cooking Time",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-cost-to-set-cooking-time/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
