import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2452,
  slug: "words-within-two-edits-of-dictionary",
  title: "Words Within Two Edits of Dictionary",
  difficulty: "medium",
  url: "https://leetcode.com/problems/words-within-two-edits-of-dictionary/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
