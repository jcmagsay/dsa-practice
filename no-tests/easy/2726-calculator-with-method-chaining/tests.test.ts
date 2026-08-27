import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2726,
  slug: "calculator-with-method-chaining",
  title: "Calculator with Method Chaining",
  difficulty: "easy",
  url: "https://leetcode.com/problems/calculator-with-method-chaining/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
