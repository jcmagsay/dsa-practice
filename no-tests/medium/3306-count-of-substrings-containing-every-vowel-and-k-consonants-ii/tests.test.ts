import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3306,
  slug: "count-of-substrings-containing-every-vowel-and-k-consonants-ii",
  title: "Count of Substrings Containing Every Vowel and K Consonants II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
