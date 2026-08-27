import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 792,
  slug: "number-of-matching-subsequences",
  title: "Number of Matching Subsequences",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-matching-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
