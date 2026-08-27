import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1005,
  slug: "maximize-sum-of-array-after-k-negations",
  title: "Maximize Sum Of Array After K Negations",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
