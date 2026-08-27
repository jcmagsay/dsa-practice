import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1799,
  slug: "maximize-score-after-n-operations",
  title: "Maximize Score After N Operations",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximize-score-after-n-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
