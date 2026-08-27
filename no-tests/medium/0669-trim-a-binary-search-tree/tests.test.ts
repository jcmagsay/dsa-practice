import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 669,
  slug: "trim-a-binary-search-tree",
  title: "Trim a Binary Search Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/trim-a-binary-search-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
