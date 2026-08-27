import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2586,
  slug: "count-the-number-of-vowel-strings-in-range",
  title: "Count the Number of Vowel Strings in Range",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-the-number-of-vowel-strings-in-range/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
