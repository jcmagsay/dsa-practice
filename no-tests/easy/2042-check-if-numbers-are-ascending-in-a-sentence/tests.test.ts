import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2042,
  slug: "check-if-numbers-are-ascending-in-a-sentence",
  title: "Check if Numbers Are Ascending in a Sentence",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-numbers-are-ascending-in-a-sentence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
