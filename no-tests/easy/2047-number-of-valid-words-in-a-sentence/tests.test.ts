import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2047,
  slug: "number-of-valid-words-in-a-sentence",
  title: "Number of Valid Words in a Sentence",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-valid-words-in-a-sentence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
