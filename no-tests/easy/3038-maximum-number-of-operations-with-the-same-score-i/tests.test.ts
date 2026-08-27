import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3038,
  slug: "maximum-number-of-operations-with-the-same-score-i",
  title: "Maximum Number of Operations With the Same Score I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
