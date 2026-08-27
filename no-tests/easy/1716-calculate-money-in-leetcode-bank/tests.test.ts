import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1716,
  slug: "calculate-money-in-leetcode-bank",
  title: "Calculate Money in Leetcode Bank",
  difficulty: "easy",
  url: "https://leetcode.com/problems/calculate-money-in-leetcode-bank/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
