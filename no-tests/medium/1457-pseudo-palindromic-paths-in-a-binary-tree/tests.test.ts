import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1457,
  slug: "pseudo-palindromic-paths-in-a-binary-tree",
  title: "Pseudo-Palindromic Paths in a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
