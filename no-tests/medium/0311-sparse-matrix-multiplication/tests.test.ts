import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 311,
  slug: "sparse-matrix-multiplication",
  title: "Sparse Matrix Multiplication",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sparse-matrix-multiplication/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
