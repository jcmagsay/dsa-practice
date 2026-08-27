import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1672,
  slug: "richest-customer-wealth",
  title: "Richest Customer Wealth",
  difficulty: "easy",
  url: "https://leetcode.com/problems/richest-customer-wealth/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
