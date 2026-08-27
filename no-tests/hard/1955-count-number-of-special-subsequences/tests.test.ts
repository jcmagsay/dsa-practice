import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1955,
  slug: "count-number-of-special-subsequences",
  title: "Count Number of Special Subsequences",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-number-of-special-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
