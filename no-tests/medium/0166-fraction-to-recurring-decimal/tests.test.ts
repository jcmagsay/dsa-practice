import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 166,
  slug: "fraction-to-recurring-decimal",
  title: "Fraction to Recurring Decimal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/fraction-to-recurring-decimal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
