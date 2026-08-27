import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 411,
  slug: "minimum-unique-word-abbreviation",
  title: "Minimum Unique Word Abbreviation",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-unique-word-abbreviation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
