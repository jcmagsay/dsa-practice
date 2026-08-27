import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1570,
  slug: "dot-product-of-two-sparse-vectors",
  title: "Dot Product of Two Sparse Vectors",
  difficulty: "medium",
  url: "https://leetcode.com/problems/dot-product-of-two-sparse-vectors/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
