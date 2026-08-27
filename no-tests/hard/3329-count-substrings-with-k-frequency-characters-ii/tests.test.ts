import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3329,
  slug: "count-substrings-with-k-frequency-characters-ii",
  title: "Count Substrings With K-Frequency Characters II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-substrings-with-k-frequency-characters-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
