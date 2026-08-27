import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3541,
  slug: "find-most-frequent-vowel-and-consonant",
  title: "Find Most Frequent Vowel and Consonant",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
