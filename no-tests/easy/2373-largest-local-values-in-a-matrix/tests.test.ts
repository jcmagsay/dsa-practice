import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2373,
  slug: "largest-local-values-in-a-matrix",
  title: "Largest Local Values in a Matrix",
  difficulty: "easy",
  url: "https://leetcode.com/problems/largest-local-values-in-a-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
