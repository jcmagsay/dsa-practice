import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2063,
  slug: "vowels-of-all-substrings",
  title: "Vowels of All Substrings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/vowels-of-all-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
