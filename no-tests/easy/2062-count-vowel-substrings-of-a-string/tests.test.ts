import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2062,
  slug: "count-vowel-substrings-of-a-string",
  title: "Count Vowel Substrings of a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-vowel-substrings-of-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
