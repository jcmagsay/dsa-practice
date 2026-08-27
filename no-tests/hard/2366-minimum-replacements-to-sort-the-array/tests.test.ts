import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2366,
  slug: "minimum-replacements-to-sort-the-array",
  title: "Minimum Replacements to Sort the Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-replacements-to-sort-the-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
