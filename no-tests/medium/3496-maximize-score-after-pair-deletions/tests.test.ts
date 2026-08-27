import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3496,
  slug: "maximize-score-after-pair-deletions",
  title: "Maximize Score After Pair Deletions",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximize-score-after-pair-deletions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
