import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1638,
  slug: "count-substrings-that-differ-by-one-character",
  title: "Count Substrings That Differ by One Character",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-substrings-that-differ-by-one-character/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
