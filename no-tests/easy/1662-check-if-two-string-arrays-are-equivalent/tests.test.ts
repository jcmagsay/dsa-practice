import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1662,
  slug: "check-if-two-string-arrays-are-equivalent",
  title: "Check If Two String Arrays are Equivalent",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
