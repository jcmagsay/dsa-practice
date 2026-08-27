import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 408,
  slug: "valid-word-abbreviation",
  title: "Valid Word Abbreviation",
  difficulty: "easy",
  url: "https://leetcode.com/problems/valid-word-abbreviation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
