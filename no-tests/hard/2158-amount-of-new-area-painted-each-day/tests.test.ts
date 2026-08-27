import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2158,
  slug: "amount-of-new-area-painted-each-day",
  title: "Amount of New Area Painted Each Day",
  difficulty: "hard",
  url: "https://leetcode.com/problems/amount-of-new-area-painted-each-day/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
