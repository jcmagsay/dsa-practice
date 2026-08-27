import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 199,
  slug: "binary-tree-right-side-view",
  title: "Binary Tree Right Side View",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-tree-right-side-view/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
