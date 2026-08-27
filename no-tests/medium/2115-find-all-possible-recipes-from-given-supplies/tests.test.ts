import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2115,
  slug: "find-all-possible-recipes-from-given-supplies",
  title: "Find All Possible Recipes from Given Supplies",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
