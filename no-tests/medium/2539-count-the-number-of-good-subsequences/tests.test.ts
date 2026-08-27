import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2539,
  slug: "count-the-number-of-good-subsequences",
  title: "Count the Number of Good Subsequences",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-the-number-of-good-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
