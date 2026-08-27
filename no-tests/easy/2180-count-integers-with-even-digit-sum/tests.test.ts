import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2180,
  slug: "count-integers-with-even-digit-sum",
  title: "Count Integers With Even Digit Sum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-integers-with-even-digit-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
