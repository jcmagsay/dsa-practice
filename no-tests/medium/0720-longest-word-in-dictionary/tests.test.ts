import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 720,
  slug: "longest-word-in-dictionary",
  title: "Longest Word in Dictionary",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-word-in-dictionary/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
