import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1191,
  slug: "k-concatenation-maximum-sum",
  title: "K-Concatenation Maximum Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/k-concatenation-maximum-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
