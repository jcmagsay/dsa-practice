import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2797,
  slug: "partial-function-with-placeholders",
  title: "Partial Function with Placeholders",
  difficulty: "easy",
  url: "https://leetcode.com/problems/partial-function-with-placeholders/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
