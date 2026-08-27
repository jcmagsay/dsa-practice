import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1371,
  slug: "find-the-longest-substring-containing-vowels-in-even-counts",
  title: "Find the Longest Substring Containing Vowels in Even Counts",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
