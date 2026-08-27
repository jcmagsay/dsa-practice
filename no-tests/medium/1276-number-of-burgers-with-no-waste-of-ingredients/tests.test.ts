import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1276,
  slug: "number-of-burgers-with-no-waste-of-ingredients",
  title: "Number of Burgers with No Waste of Ingredients",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-burgers-with-no-waste-of-ingredients/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
