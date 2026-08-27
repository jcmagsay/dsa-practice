import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 537,
  slug: "complex-number-multiplication",
  title: "Complex Number Multiplication",
  difficulty: "medium",
  url: "https://leetcode.com/problems/complex-number-multiplication/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
