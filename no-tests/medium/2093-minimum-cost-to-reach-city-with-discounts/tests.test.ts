import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2093,
  slug: "minimum-cost-to-reach-city-with-discounts",
  title: "Minimum Cost to Reach City With Discounts",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-cost-to-reach-city-with-discounts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
