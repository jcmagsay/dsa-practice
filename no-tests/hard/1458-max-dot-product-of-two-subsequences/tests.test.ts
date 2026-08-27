import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1458,
  slug: "max-dot-product-of-two-subsequences",
  title: "Max Dot Product of Two Subsequences",
  difficulty: "hard",
  url: "https://leetcode.com/problems/max-dot-product-of-two-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
