import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1455,
  slug: "check-if-a-word-occurs-as-a-prefix-of-any-word-in-a-sentence",
  title: "Check If a Word Occurs As a Prefix of Any Word in a Sentence",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-a-word-occurs-as-a-prefix-of-any-word-in-a-sentence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
