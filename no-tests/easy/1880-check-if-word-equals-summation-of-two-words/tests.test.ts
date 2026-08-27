import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1880,
  slug: "check-if-word-equals-summation-of-two-words",
  title: "Check if Word Equals Summation of Two Words",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
