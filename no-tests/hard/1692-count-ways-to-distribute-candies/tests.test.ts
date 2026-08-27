import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1692,
  slug: "count-ways-to-distribute-candies",
  title: "Count Ways to Distribute Candies",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-ways-to-distribute-candies/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
