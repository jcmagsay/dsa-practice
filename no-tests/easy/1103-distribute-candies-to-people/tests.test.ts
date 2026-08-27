import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1103,
  slug: "distribute-candies-to-people",
  title: "Distribute Candies to People",
  difficulty: "easy",
  url: "https://leetcode.com/problems/distribute-candies-to-people/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
