import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2743,
  slug: "count-substrings-without-repeating-character",
  title: "Count Substrings Without Repeating Character",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-substrings-without-repeating-character/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
