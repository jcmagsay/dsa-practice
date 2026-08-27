import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2859,
  slug: "sum-of-values-at-indices-with-k-set-bits",
  title: "Sum of Values at Indices With K Set Bits",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
