import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1119,
  slug: "remove-vowels-from-a-string",
  title: "Remove Vowels from a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/remove-vowels-from-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
