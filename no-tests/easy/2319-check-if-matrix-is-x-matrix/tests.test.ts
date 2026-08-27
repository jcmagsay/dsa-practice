import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2319,
  slug: "check-if-matrix-is-x-matrix",
  title: "Check if Matrix Is X-Matrix",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-matrix-is-x-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
