import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2123,
  slug: "minimum-operations-to-remove-adjacent-ones-in-matrix",
  title: "Minimum Operations to Remove Adjacent Ones in Matrix",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
