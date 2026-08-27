import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1628,
  slug: "design-an-expression-tree-with-evaluate-function",
  title: "Design an Expression Tree With Evaluate Function",
  difficulty: "medium",
  url: "https://leetcode.com/problems/design-an-expression-tree-with-evaluate-function/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
