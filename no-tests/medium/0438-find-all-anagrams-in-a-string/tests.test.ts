import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 438,
  slug: "find-all-anagrams-in-a-string",
  title: "Find All Anagrams in a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
