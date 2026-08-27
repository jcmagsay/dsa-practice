import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1451,
  slug: "rearrange-words-in-a-sentence",
  title: "Rearrange Words in a Sentence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/rearrange-words-in-a-sentence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
