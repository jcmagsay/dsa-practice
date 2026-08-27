import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2517,
  slug: "maximum-tastiness-of-candy-basket",
  title: "Maximum Tastiness of Candy Basket",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-tastiness-of-candy-basket/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
