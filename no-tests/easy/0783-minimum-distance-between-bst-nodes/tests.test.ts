import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 783,
  slug: "minimum-distance-between-bst-nodes",
  title: "Minimum Distance Between BST Nodes",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-distance-between-bst-nodes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
