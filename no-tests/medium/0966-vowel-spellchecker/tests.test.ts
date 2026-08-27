import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 966,
  slug: "vowel-spellchecker",
  title: "Vowel Spellchecker",
  difficulty: "medium",
  url: "https://leetcode.com/problems/vowel-spellchecker/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
