import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2928,
  slug: "distribute-candies-among-children-i",
  title: "Distribute Candies Among Children I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/distribute-candies-among-children-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
