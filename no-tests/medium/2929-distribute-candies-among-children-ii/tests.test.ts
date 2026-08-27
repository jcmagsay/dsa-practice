import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2929,
  slug: "distribute-candies-among-children-ii",
  title: "Distribute Candies Among Children II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/distribute-candies-among-children-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
