import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1727,
  slug: "largest-submatrix-with-rearrangements",
  title: "Largest Submatrix With Rearrangements",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-submatrix-with-rearrangements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
