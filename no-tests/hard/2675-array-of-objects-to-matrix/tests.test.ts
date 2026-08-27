import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2675,
  slug: "array-of-objects-to-matrix",
  title: "Array of Objects to Matrix",
  difficulty: "hard",
  url: "https://leetcode.com/problems/array-of-objects-to-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
