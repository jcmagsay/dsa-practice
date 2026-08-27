import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1170,
  slug: "compare-strings-by-frequency-of-the-smallest-character",
  title: "Compare Strings by Frequency of the Smallest Character",
  difficulty: "medium",
  url: "https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
