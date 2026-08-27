import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 257,
  slug: "binary-tree-paths",
  title: "Binary Tree Paths",
  difficulty: "easy",
  url: "https://leetcode.com/problems/binary-tree-paths/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
