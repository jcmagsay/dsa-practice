import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2559,
  slug: "count-vowel-strings-in-ranges",
  title: "Count Vowel Strings in Ranges",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-vowel-strings-in-ranges/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
