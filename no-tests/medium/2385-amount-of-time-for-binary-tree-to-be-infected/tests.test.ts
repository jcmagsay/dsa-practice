import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2385,
  slug: "amount-of-time-for-binary-tree-to-be-infected",
  title: "Amount of Time for Binary Tree to Be Infected",
  difficulty: "medium",
  url: "https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
