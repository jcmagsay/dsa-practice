import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2303,
  slug: "calculate-amount-paid-in-taxes",
  title: "Calculate Amount Paid in Taxes",
  difficulty: "easy",
  url: "https://leetcode.com/problems/calculate-amount-paid-in-taxes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
