import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2483,
  slug: "minimum-penalty-for-a-shop",
  title: "Minimum Penalty for a Shop",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-penalty-for-a-shop/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
