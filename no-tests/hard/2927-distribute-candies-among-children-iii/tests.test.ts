import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2927,
  slug: "distribute-candies-among-children-iii",
  title: "Distribute Candies Among Children III",
  difficulty: "hard",
  url: "https://leetcode.com/problems/distribute-candies-among-children-iii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
