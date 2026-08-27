import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2273,
  slug: "find-resultant-array-after-removing-anagrams",
  title: "Find Resultant Array After Removing Anagrams",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
