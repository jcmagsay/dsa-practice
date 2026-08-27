import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2570,
  slug: "merge-two-2d-arrays-by-summing-values",
  title: "Merge Two 2D Arrays by Summing Values",
  difficulty: "easy",
  url: "https://leetcode.com/problems/merge-two-2d-arrays-by-summing-values/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
