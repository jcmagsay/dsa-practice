import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 904,
  slug: "fruit-into-baskets",
  title: "Fruit Into Baskets",
  difficulty: "medium",
  url: "https://leetcode.com/problems/fruit-into-baskets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
