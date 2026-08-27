import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2264,
  slug: "largest-3-same-digit-number-in-string",
  title: "Largest 3-Same-Digit Number in String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/largest-3-same-digit-number-in-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
