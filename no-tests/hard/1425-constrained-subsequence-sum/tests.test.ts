import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1425,
  slug: "constrained-subsequence-sum",
  title: "Constrained Subsequence Sum",
  difficulty: "hard",
  url: "https://leetcode.com/problems/constrained-subsequence-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
