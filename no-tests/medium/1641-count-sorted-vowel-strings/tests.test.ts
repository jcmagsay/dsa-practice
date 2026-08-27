import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1641,
  slug: "count-sorted-vowel-strings",
  title: "Count Sorted Vowel Strings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-sorted-vowel-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
