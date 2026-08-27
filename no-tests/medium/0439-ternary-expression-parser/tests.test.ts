import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 439,
  slug: "ternary-expression-parser",
  title: "Ternary Expression Parser",
  difficulty: "medium",
  url: "https://leetcode.com/problems/ternary-expression-parser/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
