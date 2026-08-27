import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1612,
  slug: "check-if-two-expression-trees-are-equivalent",
  title: "Check If Two Expression Trees are Equivalent",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
