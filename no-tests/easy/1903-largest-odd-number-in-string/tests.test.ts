import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1903,
  slug: "largest-odd-number-in-string",
  title: "Largest Odd Number in String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/largest-odd-number-in-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
