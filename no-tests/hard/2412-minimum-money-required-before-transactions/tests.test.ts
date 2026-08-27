import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2412,
  slug: "minimum-money-required-before-transactions",
  title: "Minimum Money Required Before Transactions",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-money-required-before-transactions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
