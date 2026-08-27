import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1207,
  slug: "unique-number-of-occurrences",
  title: "Unique Number of Occurrences",
  difficulty: "easy",
  url: "https://leetcode.com/problems/unique-number-of-occurrences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
