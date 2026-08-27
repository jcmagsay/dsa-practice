import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2946,
  slug: "matrix-similarity-after-cyclic-shifts",
  title: "Matrix Similarity After Cyclic Shifts",
  difficulty: "easy",
  url: "https://leetcode.com/problems/matrix-similarity-after-cyclic-shifts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
