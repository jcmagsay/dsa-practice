import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 501,
  slug: "find-mode-in-binary-search-tree",
  title: "Find Mode in Binary Search Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-mode-in-binary-search-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
