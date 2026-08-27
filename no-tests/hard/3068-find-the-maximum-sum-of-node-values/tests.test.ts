import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3068,
  slug: "find-the-maximum-sum-of-node-values",
  title: "Find the Maximum Sum of Node Values",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-maximum-sum-of-node-values/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
