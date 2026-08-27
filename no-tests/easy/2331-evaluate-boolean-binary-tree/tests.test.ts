import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2331,
  slug: "evaluate-boolean-binary-tree",
  title: "Evaluate Boolean Binary Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/evaluate-boolean-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
