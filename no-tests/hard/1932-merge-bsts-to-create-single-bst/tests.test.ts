import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1932,
  slug: "merge-bsts-to-create-single-bst",
  title: "Merge BSTs to Create Single BST",
  difficulty: "hard",
  url: "https://leetcode.com/problems/merge-bsts-to-create-single-bst/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
