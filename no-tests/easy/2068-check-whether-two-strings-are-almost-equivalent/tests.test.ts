import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2068,
  slug: "check-whether-two-strings-are-almost-equivalent",
  title: "Check Whether Two Strings are Almost Equivalent",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-whether-two-strings-are-almost-equivalent/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
