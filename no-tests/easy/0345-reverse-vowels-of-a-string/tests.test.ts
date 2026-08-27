import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 345,
  slug: "reverse-vowels-of-a-string",
  title: "Reverse Vowels of a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/reverse-vowels-of-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
