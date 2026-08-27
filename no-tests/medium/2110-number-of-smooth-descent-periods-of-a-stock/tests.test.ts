import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2110,
  slug: "number-of-smooth-descent-periods-of-a-stock",
  title: "Number of Smooth Descent Periods of a Stock",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
