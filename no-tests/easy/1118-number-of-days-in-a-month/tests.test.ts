import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1118,
  slug: "number-of-days-in-a-month",
  title: "Number of Days in a Month",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-days-in-a-month/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
