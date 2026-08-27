import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2431,
  slug: "maximize-total-tastiness-of-purchased-fruits",
  title: "Maximize Total Tastiness of Purchased Fruits",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
