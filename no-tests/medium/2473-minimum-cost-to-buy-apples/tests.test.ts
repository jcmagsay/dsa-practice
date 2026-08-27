import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2473,
  slug: "minimum-cost-to-buy-apples",
  title: "Minimum Cost to Buy Apples",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-cost-to-buy-apples/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
