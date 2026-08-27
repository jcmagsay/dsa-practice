import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 958,
  slug: "check-completeness-of-a-binary-tree",
  title: "Check Completeness of a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-completeness-of-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
