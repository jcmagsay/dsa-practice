import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1832,
  slug: "check-if-the-sentence-is-pangram",
  title: "Check if the Sentence Is Pangram",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-the-sentence-is-pangram/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
